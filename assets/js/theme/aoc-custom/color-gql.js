import $ from 'jquery';

export default function () {
    function colorGraphQL() {
        if( $('#bestSeller-section .productCarousel article.card').length ) {
            
            var cardIds = [];
            $('#bestSeller-section .productCarousel article.card').each(function(){
                cardIds.push($(this).attr('data-entity-id'));
            });

            cardIds = cardIds.map(Number);

            //var jsContext = JSON.parse({{jsContext}});
            //console.log(jsContext.tokenBruh);

            //To fecth featuredProducts
            //'Authorization':'Bearer {{ settings.storefront_api.token }}'

            fetch('/graphql', {
                method: 'POST',
                credentials: 'same-origin',
                headers: {
                    'Content-type':'application/json',
                    'Authorization':'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJFUzI1NiJ9.eyJjaWQiOjEsImNvcnMiOlsiaHR0cHM6Ly9zdG9yZS0zdmRnaDZ3dG94Lm15YmlnY29tbWVyY2UuY29tIl0sImVhdCI6MTcxMjcxODQ5NCwiaWF0IjoxNzEyNTQ1Njk0LCJpc3MiOiJCQyIsInNpZCI6OTk5NDIzNDMwLCJzdWIiOiJCQyIsInN1Yl90eXBlIjowLCJ0b2tlbl90eXBlIjoxfQ.WgPxN4Jswgb4f-pglXrAbsJ2dS8FjICu5Q1dkK5uP-s7lel_jslv51_-3BMIVMRAYsXSczO4vQj9E-OkK-1m8A'
                },
                body: JSON.stringify({
                    query: `
                    query featuredProducts {
                        site {
                            products(entityIds: [`+ cardIds +`]) {
                            edges {
                                node {
                                name
                                entityId
                                productOptions {
                                    edges {
                                    node {
                                        displayName
                                        ... on MultipleChoiceOption {
                                        __typename
                                        isVariantOption
                                        values {
                                            edges {
                                            node {
                                                label
                                            }
                                            }
                                        }
                                        }
                                    }
                                    }
                                }
                                }
                            }
                            }
                        }
                        }
                    `
                }),
            })

            .then(res => res.json())
            .then(json => {

                console.log(json);
                
                if( $(json.data.site.products.edges).length != 0 ) {
                    var ft_count = $(json.data.site.products.edges).length;
                    var ftSlick_count = $('#bestSeller-section .slick-track article.card').length;

                    if( ft_count == ftSlick_count ) {

                        for (let ftCtr = 0; ftCtr < ftSlick_count; ftCtr++) {
                            var cardOptions = $(json.data.site.products.edges[ftCtr].node.productOptions.edges[0].node.values.edges);
                            var entityId = $(json.data.site.products.edges[ftCtr].node.entityId);
                            var cardSelector = $('#bestSeller-section .slick-track').find("[data-entity-id='" + entityId[0] + "'");

                            if( $(cardOptions).length > 1) { 
                                $('<div class="text-center cardColorCtr"><span>' + $(cardOptions).length + ' COLORS AVAILABLE</span></div>').insertAfter( $(cardSelector).find("h3.card-title") );
                            } else {
                                $('<div class="text-center cardColorCtr"><span>' + $(cardOptions).length + ' COLOR AVAILABLE</span></div>').insertAfter( $(cardSelector).find("h3.card-title") );
                            }
            
                        }
                        
                    }
                }
            })
        }
    }

    $(document).ready(function(){
        colorGraphQL();
    });
}
