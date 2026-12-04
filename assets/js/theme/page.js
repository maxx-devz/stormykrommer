import PageManager from './page-manager';
import utils from '@bigcommerce/stencil-utils';

export default class Page extends PageManager {

    defaultImage(html) {
        if ($('.page-15').length > 0 || $('.pet-lander').length > 0) {
            const $card = $(html);
            const $swatches = $card.find('.swatch-options');
            if (!$swatches.find('li').length) {
                const src = $card.find('.card-image').data('src');
                const newList = `<li><span class="form-option-swatch"><span class="form-option-variant form-option-variant--pattern" style="background-image: url('${src}');"></span></span></li>`;
                $card.find('.swatch-options').addClass('swatch-default');
                $card.find('.swatch-options').append(newList);
            }
            return $card;
        }
    }

    before(next) {
        if ($('.pet-lander').length > 0) {
            const $petLine = $('.pet-line');
            if ($petLine.length) {
                // Do a little sanitation and remove whitespace assuming user error
                const $ul = $petLine.find('.productGrid');
                const productString = $ul.data('product-ids').toString().replace(' ', '');
                const productIDs = productString.split(',');
                $.each(productIDs, (i, val) => {
                    console.log(val);
                    utils.api.product.getById(val, { template: 'products/card-single', quickview: false }, (err, response) => {
                        const $card = this.defaultImage(response);
                        $ul.append($card);
                    });
                });
            }
            const $dogBed = $('.dog-bed');
            if ($dogBed.length) {
                // Do a little sanitation and remove whitespace assuming user error
                const $ul = $dogBed.find('.productGrid');
                const productString = $ul.data('product-ids').toString().replace(' ', '');
                const productIDs = productString.split(',');
                $.each(productIDs, (i, val) => {
                    utils.api.product.getById(val, { template: 'products/card-single', quickview: false }, (err, response) => {
                        const $card = this.defaultImage(response);
                        $ul.append($card);
                    });
                });
            }
        }
        if ($('.merrell-stormy-lander').length > 0) {
            const $merrellLander = $('.merrell-sk-line');
            if ($merrellLander.length) {
                // Do a little sanitation and remove whitespace assuming user error
                const productString = '383,384,385,386';
                const productIDs = productString.split(',');
                $.each(productIDs, (i, val) => {
                    utils.api.product.getById(val, { template: 'products/card-single', quickview: false }, (err, response) => {
                        $merrellLander.find('.productGrid').append(response);
                        const currentProduct = $(`article.card[data-pid=${val}]`);
                        const $ul = $(currentProduct);
                        let numSwatches = $ul.find('li').length;
                        if (numSwatches <= 1) { numSwatches = 1; }
                        currentProduct.find('.styles-available').text(`${numSwatches} Color(s) Available`);
                        currentProduct.find('.swatch-options').remove();
                    });
                });
            }
        }

        if ($('.landing-page-2012').length > 0) {
            const $categoryHoliday1 = $('.landing-four-col-2012');
            if ($categoryHoliday1.length) {
                // Do a little sanitation and remove whitespace assuming user error
                const productString = '572,125,495,183';
                const productIDs = productString.split(',');
                $.each(productIDs, (i, val) => {
                    utils.api.product.getById(val, { template: 'products/card-single', quickview: false }, (err, response) => {
                        $categoryHoliday1.find('.productGrid').append(response);
                        const currentProduct = $(`article.card[data-pid=${val}]`);
                        const $ul = $(currentProduct);
                        let numSwatches = $ul.find('li').length;
                        if (numSwatches <= 1) { numSwatches = 1; }
                        currentProduct.find('.styles-available').text(`${numSwatches} Color(s) Available`);
                        currentProduct.find('.swatch-options').remove();
                    });
                });
            }

        }
        next();
    }

    loaded(next) {
        next();
    }

    after(next) {
        next();
    }

}
