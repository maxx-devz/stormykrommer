import $ from 'jquery';

const Fraction = require('fractional').Fraction;

export default function () {
    // Handle custom forms with zapier

    // Cap size stuff
    $('#getCapSize').submit((event) => {
        const $form = $(event.currentTarget);
        const $circ = $form.find('#circumference');
        const capMeasurement = $circ.val() / Math.PI;
        const capMeasurement8th = Math.round(capMeasurement * 8) / 8; // Round to nearest 8th (.125)
        const capSizeReadable = new Fraction(capMeasurement8th).toString();

        // Get the next nearest size by adding 1/8 inch
        const capSizeReadableL = new Fraction(capMeasurement8th).add(new Fraction(1, 8)).toString();
        const capSize = capSizeReadable.replace(/(\d)\/(\d)/, '&frac$1$2;');
        const capSizeL = capSizeReadableL.replace(/(\d)\/(\d)/, '&frac$1$2;');
        const capMatch = capSizeReadable.replace(' ', '-').replace('/', '');
        $form.find('.yourSize').show();
        $form.find('.yourSize .size').html(capSize);
        $form.find('.yourSize .sizeUp').html(capSizeL);
        $('[data-size]').parent('.table-size-cell').removeClass('active');
        $(`[data-size="${capMatch}"]`).parent('.table-size-cell').addClass('active');
    });

    $('#formCapRegistration').submit((event) => {
        event.preventDefault();
        let message;
        let classes = 'alertBox--error';
        const fName = $('#fName').val();
        const $form = $(event.currentTarget);
        const data = $form.serializeArray();
        const submitDate = new Date();
        data.push({ name: 'submitDate', value: submitDate });
        const recaptchaResponse = grecaptcha.getResponse();

        if (recaptchaResponse.length === 0) {
          // reCAPTCHA not verified, display an error message
          classes = 'alertBox--error';
          message = 'Please complete the reCAPTCHA challenge.';
          $('.alertBox').addClass(classes).show();
          $('.alertBox-message').html(message);
          return;
        }
        
        if ($('#email').val() !== '' && $('#phone').val() !== '' && fName !== '') {
            $.post('https://hooks.zapier.com/hooks/catch/2410429/77c5kz/', data, (d) => {
                if (d.status === 'success') {
                    classes = 'alertBox--success';
                    message = `<span class="name">${fName}</span>, thanks for registering your new cap.`;
                } else {
                    classes = 'alertBox--error';
                    message = 'Oops, something has gone wrong, plesae try again or give us a call at 888-455-2253.';
                }
                $('.alertBox').addClass(classes).show();
                $('.alertBox-message').html(message);
            }, 'json');
        } else {
            $('.alertBox').addClass(classes).show();
            $('.alertBox-message').html('Please submit all fields');
        }
    });

    $('#formTour').submit((event) => {
        event.preventDefault();
        let message;
        let classes = 'alertBox--error';
        const fName = $('#fName').val();
        const $form = $(event.currentTarget);
        const data = $form.serializeArray();
        const submitDate = new Date();
        data.push({ name: 'submitDate', value: submitDate });
        if ($('#email').val() !== '' && $('#phone').val() !== '' && fName !== '') {
            $.post('https://hooks.zapier.com/hooks/catch/2410429/5ae350/', data, (d) => {
                if (d.status === 'success') {
                    classes = 'alertBox--success';
                    message = `<span class="name">${fName}</span>, thanks for scheduling a tour - see you soon!`;
                } else {
                    classes = 'alertBox--error';
                    message = 'Oops, something has gone wrong, plesae try again or give us a call at 888-455-2253.';
                }
                $('.alertBox').addClass(classes).show();
                $('.alertBox-message').html(message);
            }, 'json');
        } else {
            $('.alertBox').addClass(classes).show();
            $('.alertBox-message').html('Please submit all fields');
        }
    });

    $('#formSubscribe').submit((event) => {
        event.preventDefault();
        let message;
        let classes = 'alertBox--error';
        const $form = $(event.currentTarget);
        const data = $form.serializeArray();
        if ($('#email').val() !== '') {
            $.post('https://hooks.zapier.com/hooks/catch/2410429/77x34b/', data, (d) => {
                if (d.status === 'success') {
                    classes = 'alertBox--success';
                    message = 'Thank you for subscribing to the Stormy Kromer newsletter';
                } else {
                    classes = 'alertBox--error';
                    message = 'Oops, something has gone wrong, plesae try again or give us a call at 888-455-2253.';
                }
                $('.alertBox').addClass(classes).show();
                $('#formSubscribe').remove();
                $('.alertBox-message').html(message);
            }, 'json');
        } else {
            $('.alertBox').addClass(classes).show();
            $('.alertBox-message').html('Please submit all fields');
        }
    });
}
