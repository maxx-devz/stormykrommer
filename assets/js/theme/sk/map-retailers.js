import $ from 'jquery';

const allMarkers = {};
let retailers = [];
let map;
let geocoder;
let usingAutoComplete = false;

function deg2Rad(deg) {
    return deg * Math.PI / 180;
}

function pythagorasEquirectangular(lat1, lon1, lat2, lon2) {
    const lat1deg = deg2Rad(lat1);
    const lat2deg = deg2Rad(lat2);
    const lon1deg = deg2Rad(lon1);
    const lon2deg = deg2Rad(lon2);
    const R = 3959; // Miles
    const x = (lon2deg - lon1deg) * Math.cos((lat1deg + lat2deg) / 2);
    const y = (lat2deg - lat1deg);
    const d = Math.sqrt(x * x + y * y) * R;
    return d;
}

// function hideTopLocation(id) {
//     // Hide from the list view since we're highlighting it on top
//     $('.retailers .offline li').show();
//     $(`.retailers .offline li[data-id="${id}"]`).hide();
// }

function updateClickStates() {
    $('.retailers .offline li h4').on('click', (event) => {
        const locID = $(event.currentTarget).parent('li').attr('data-id');
        google.maps.event.trigger(allMarkers[locID], 'click');
        map.panTo(allMarkers[locID].getPosition());
        map.setZoom(13);
    });
}

function compare(a, b) {
    if (a.distance < b.distance) {
        return -1;
    }
    if (a.distance > b.distance) {
        return 1;
    }
    return 0;
}

function getCityState(addressComponents) {
    const location = {};
    for (let ac = 0; ac < addressComponents.length; ac++) {
        const component = addressComponents[ac];

        switch (component.types[0]) {
        case 'locality':
            location.city = component.long_name;
            break;
        case 'administrative_area_level_1':
            location.state = component.short_name;
            break;
        case 'country':
            location.country = component.long_name;
            location.registered_country_iso_code = component.short_name;
            break;
        default:
            break;
        }
    }

    if (location.city === null || location.city === undefined) {
        location.city = 'Way Out There';
    }

    $('.locale').text(`${location.city}, ${location.state}`);
}

function nearestLocations(lat, lng, data) {
    const locations = [];
    $.each(data, (key, loc) => {
        const dif = pythagorasEquirectangular(lat, lng, loc.lat, loc.lng);
        locations[key] = loc;
        locations[key].distance = dif;
    });

    // Switch back to retailers list
    $('.retailers .toggleLink').removeClass('is-open');
    $('.retailers .isOffline').addClass('is-open');
    $('.retailers .offline').show();
    $('.retailers .online').hide();

    const closestLocations = locations.sort(compare).slice(0, 20);

    const $retailerList = $('.retailers .offline ul');
    $retailerList.empty();
    $.each(closestLocations, (key, loc) => {
        $retailerList.append(`<li class="listing" data-id="${loc.id}">
            <h4>${loc.na}</h4>
            <p class="address">${loc.ad}<br />
            ${loc.ci}, ${loc.st}<br />
            ${loc.ph}</p>
            <p><span class="distance">${loc.distance.toFixed(1)} miles</span><br/ >
            <a href="https://www.google.com/maps?saddr=My+Location&daddr=${loc.lat},${loc.lng}" target="_blank">Directions</a></p>
            </li>`);
    });

    // Match heights of all the listings
    let highestBox = 0;
    $retailerList.find('li').each((i, el) => {
        const $ele = $(el);
        if ($ele.height() > highestBox) {
            highestBox = $ele.height();
        }
    });

    // Set the height of all those children to whichever was highest
    $('.retailers .offline ul li').height(highestBox);

    // Update the distance of the highlighted location
    // Could likely be done more efficiently
    const $highlighted = $('.retailers .offline .location');
    const highlightedLat = $highlighted.attr('data-lat');
    const highlightedLng = $highlighted.attr('data-lng');
    const highlightedDif = pythagorasEquirectangular(lat, lng, highlightedLat, highlightedLng);
    $highlighted.find('.miles').text(highlightedDif.toFixed(1));

    // const firstId = closestLocations[0].id;
    // hideTopLocation(firstId);
    updateClickStates();
}

export default function () {
    // Toggle the online/offline retailers
    $('.retailers .toggleLink').on('click', (event) => {
        const $ele = $(event.currentTarget);
        $('.retailers .toggleLink').removeClass('is-open');
        $ele.addClass('is-open');
        if ($ele.hasClass('isOffline')) {
            $('.retailers .offline').show();
            $('.retailers .online').hide();
        } else {
            $('.retailers .online').show();
            $('.retailers .offline').hide();
        }
    });

    // Handle the retailer map
    // Ideally this should all go in its own script file
    const $retailerMap = $('#retailerMap');
    if ($retailerMap.length) {
        const retailersSrc = $retailerMap.attr('data-retailers');
        const cdnpath = retailersSrc.split('data')[0];
        let mapStyle = '';
        $.getJSON(`${cdnpath}data/mapstyle.json`, (response) => {
            mapStyle = response;
        });

        // Make sure all map scripts are loaded before we execute
        $.when(
            $.getScript('https://developers.google.com/maps/documentation/javascript/examples/markerclusterer/markerclusterer.js'),
            $.getScript('https://maps.googleapis.com/maps/api/js?key=AIzaSyCumWzYXEa7VK9kqRJPfTl5tLcTr_NFgaU&libraries=places'),
        ).done(() => {
            const skStyleMap = new google.maps.StyledMapType(mapStyle, { name: '1903' });
            map = new google.maps.Map(document.getElementById('retailerMap'), {
                // center: { lat: 42.042, lng: -101.045 }, // Mullen, Nebraska
                center: { lat: 46.454, lng: -90.171 }, // Ironwood
                zoom: 4,
                scrollwheel: false,
                maxZoom: 18,
                minZoom: 3,
                fullscreenControl: false,
                streetViewControl: false,
                mapTypeControlOptions: {
                    mapTypeIds: ['roadmap', 'skStyleMap'],
                    position: google.maps.ControlPosition.TOP_RIGHT,
                },
            });

            geocoder = new google.maps.Geocoder;

            map.mapTypes.set('skStyleMap', skStyleMap);
            map.setMapTypeId('skStyleMap');

            const cap = `${cdnpath}img/map/pin.png`;
            const capOrange = `${cdnpath}img/map/pin-orange.png`;

            // Handle autocopmlete place finder
            // const card = document.getElementById('pac-card');
            const input = document.getElementById('pac-input');
            const acoptions = {
                types: ['geocode'],
                componentRestrictions: { country: ['us', 'ca', 'uk'] },
            };
            const autocomplete = new google.maps.places.Autocomplete(input, acoptions);

            autocomplete.addListener('place_changed', () => {
                usingAutoComplete = true;
                const place = autocomplete.getPlace();
                if (!place.geometry) {
                    // User entered the name of a Place that was not suggested and
                    // pressed the Enter key, or the Place Details request failed.
                    window.alert(`No details available for: "${place.name}"`);
                    return;
                }

                // If the place has a geometry, then present it on a map.
                if (place.geometry.viewport) {
                    getCityState(place.address_components);

                    map.fitBounds(place.geometry.viewport);

                    // Get the number of makers that are within the bounds of the map
                    const bounds = map.getBounds();
                    let count = 0;
                    for (let i = 0; i < allMarkers.length; i++) {
                        const marker = allMarkers[i];
                        if (bounds.contains(marker.getPosition()) === true) {
                            count++;
                        }
                    }
                } else {
                    map.setCenter(place.geometry.location);
                    map.setZoom(17);  // Why 17? Because it looks good.
                }
            });

            // Listen for all map changes
            // Update the closest locations once idle
            map.addListener('idle', () => {
                const center = map.getCenter();

                // Get nearest town from center of map
                // We only want to do this if usingAutoComplete = false
                // Because if usingAutoComplete = true, then we know the location
                if (!usingAutoComplete) {
                    const latlng = { lat: center.lat(), lng: center.lng() };
                    geocoder.geocode({ location: latlng }, (results) => {
                        if (results) {
                            getCityState(results[0].address_components);
                        }
                    });
                }

                // reset auto copmlete
                usingAutoComplete = false;

                nearestLocations(center.lat(), center.lng(), retailers);
            });

            // Loop through each retailer from the returned json
            $.getJSON(retailersSrc, (data) => {
                retailers = data;
                nearestLocations(42.59, -88.43, data);
                $.each(data, (key, loc) => {
                    const myLatLon = new google.maps.LatLng(loc.lat, loc.lng);
                    const marker = new google.maps.Marker({
                        icon: cap,
                        position: myLatLon,
                        clickable: true,
                        map: map,
                        id: loc.id,
                        skdata: loc,
                    });

                    // Add marker click states
                    google.maps.event.addListener(marker, 'click', () => {
                        const $location = $('.retailers .offline .location');
                        const locale = $('.nearby .locale').text();
                        $.each(allMarkers, (i, val) => {
                            const markerID = val.id;
                            allMarkers[markerID].setIcon(cap);
                        });
                        marker.setIcon(capOrange);
                        $location.empty();
                        $location.show();
                        $location.attr({
                            'data-id': loc.id,
                            'data-lat': loc.lat,
                            'data-lng': loc.lng,
                        });
                        $location.append(`
                            <div class="left"></div>
                            <div class="right">
                            <h2>${loc.na}</h2>
                            <p class="address">${loc.ad}<br />
                            ${loc.ci}, ${loc.st}<br />
                            ${loc.ph}</p>
                            <p class="distance"><span class="miles">${loc.distance.toFixed(1)}</span> miles from <span class="locale">${locale}</span><br/ >
                            <a href="https://www.google.com/maps?saddr=My+Location&daddr=${loc.lat},${loc.lng}" target="_blank">Directions</a></p>
                            </div>`);

                        // Match heights
                        const boxHeight = $location.find('.right').outerHeight();
                        $location.find('.left').height(boxHeight);

                        // hideTopLocation(loc.id);
                    });

                    allMarkers[loc.id] = marker;
                });

                // All the clustering begins here
                const clusterStyles = [
                    {
                        textColor: 'white',
                        url: `${cdnpath}img/map/cluster3.png`,
                        width: 35,
                        height: 26,
                    },
                    {
                        textColor: 'white',
                        url: `${cdnpath}img/map/cluster4.png`,
                        width: 40,
                        height: 30,
                    },
                    {
                        textColor: 'white',
                        url: `${cdnpath}img/map/cluster4.png`,
                        width: 40,
                        height: 30,
                    },
                    {
                        textColor: 'white',
                        url: `${cdnpath}img/map/cluster4.png`,
                        width: 40,
                        height: 30,
                    },
                    {
                        textColor: 'white',
                        url: `${cdnpath}img/map/cluster4.png`,
                        width: 40,
                        height: 30,
                    },
                ];

                const clusteroptions = {
                    styles: clusterStyles,
                    minimumClusterSize: 3,
                    imagePath: `${cdnpath}img/map/cluster`,
                    gridSize: 60,
                };

                new MarkerClusterer(map, allMarkers, clusteroptions);
            });
        });
    }
}
