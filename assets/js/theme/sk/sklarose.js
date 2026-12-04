import $ from 'jquery';
import Cookies from 'js-cookie';

function accordionstandard() {
    const acc = document.getElementsByClassName('accordion-standard');
    let i;
    for (i = 0; i < acc.length; i++) {
        acc[i].onclick = function toggleaccordion() {
            this.classList.toggle('active');
            const panel = this.nextElementSibling;
            if (panel.style.maxHeight) {
                panel.style.maxHeight = null;
            } else {
                panel.style.maxHeight = `${panel.scrollHeight}px`;
            }
        };
    }
}

function smoothScrolling() {
    $('.jump-to-nav a,.size-jump-to,.productView-anchor-reviews a').on('click', (event) => {
        console.log('clicked');
        const $ele = $(event.currentTarget);
        const anchor = $ele.attr('href').substring(1);
        const $scrollTo = $(`#${anchor}`);
        if ($scrollTo.length > 0) {
            const offset = $scrollTo.offset().top;
            $('html, body').animate({
                scrollTop: offset,
            }, 1000);
        }
    });
}

function stickyFaq() {
    const faqcontroller = new ScrollMagic.Controller();
    const sceneStickyFaq = new ScrollMagic.Scene({ triggerElement: '.page-faq .content', duration: 5900, offset: 500 })
    .setClassToggle('.page-faq aside', 'fixed');
    sceneStickyFaq.addTo(faqcontroller);
}

function stickyHolidayRibbon() {
    const holidaycontroller = new ScrollMagic.Controller();
    const sceneHolidayRibbon = new ScrollMagic.Scene({ triggerElement: '.jump-to-nav-wrapper', duration: 12000, offset: 300 })
    .setClassToggle('.jump-to-nav-holiday', 'fixed');
    sceneHolidayRibbon.addTo(holidaycontroller);
}

export default function () {
    if (!$('div.cap-layout').length) {
        $('span.js-hide-calculator').remove();
    }

    if ($('div.no-size-layout').length) {
        $('span.size-modal-triggers').remove();
    }


    $('.setBackground').each(function backgroundimage() {
        const bg = $(this).data('background');
        $(this).css({ 'background-image': `url(${bg})` });
    });

    $('.nav-item').on('click', (event)  => {
        const $this = $(event.currentTarget);
        $this.find('.top-level-cat').toggleClass('active-drop');
    });

    $('.nav-tools .icon-search, ul.mobile-nav .icon-search').on('click', (event) => {
        const $ele = $(event.currentTarget);
        $ele.toggleClass('open');
        $('#quickSearch').toggleClass('open');
        setTimeout(() => {
            $('#search_query').focus();
        }, 40);
    });

    $('.nav-mobile .icon-search').on('click', (event) => {
        const $ele = $(event.currentTarget);
        $ele.toggleClass('open');
        $('#quickSearch').toggleClass('open');
        setTimeout(() => {
            $('#search_query').focus();
        }, 40);
    });

    $('#quickSearch .modal-close').on('click', () => {
        $('#quickSearch').removeClass('open');
    });

    $('.account-toggle').on('click', () => {
        $('.nav-account').toggleClass('open');
    });

    $('.faq-toggle').on('click', () => {
        $('.jump-to-nav').toggleClass('open');
    });

    $('#cat-switch').on('click', (event) => {
        const $this = $(event.currentTarget);
        $this.toggleClass('active');
        $('.options').toggleClass('open');
    });

    $('.jump-to-toggle').on('click', () => {
        $('.jump-to-nav-mobile ul').toggleClass('open');
    });

    $('ul.step-nav li').on('click', (event) => {
        const stepId = $(event.currentTarget).attr('data-step');
        $('ul.step-nav li').removeClass('current');
        $('.step-content').removeClass('current');
        $(event.currentTarget).addClass('current');
        $(`#${stepId}`).addClass('current');
    });

    accordionstandard();
    smoothScrolling();
    stickyFaq();
    //stickyHolidayRibbon();
    let resizeTimer;
    $(window).on('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
        }, 250);
    });
}
