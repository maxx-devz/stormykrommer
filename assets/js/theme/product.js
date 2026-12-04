/*
 Import all product specific js
 */
import $ from 'jquery';
import '@fancyapps/fancybox';
import PageManager from './page-manager';
import Review from './product/reviews';
import collapsibleFactory from './common/collapsible';
import ProductDetails from './common/product-details';
import videoGallery from './product/video-gallery';
import { classifyForm } from './common/utils/form-utils';
import modalFactory from './global/modal';
import { getProductOptions } from './category.js';

export default class Product extends PageManager {

    accordionstandard() {
        $('button.toggle-title.active').each((i, obj) => {
            const $this = $(obj);
            const $content = $this.next('.desc-split-panel');
            $content.css('max-height', 'none');
        });

        $('button.toggle-title').on('click', (event) => {
            const $this = $(event.currentTarget);
            const $content = $this.next('.desc-split-panel');
            $this.toggleClass('active');
            $content.toggleClass('active');

            if ($this.hasClass('active')) {
                $content.css('max-height', 'none');
            } else {
                $content.css('max-height', 0);
            }
        });
    }

    constructor(context) {
        super(context);
        this.url = window.location.href;
        this.$reviewLink = $('[data-reveal-id="modal-review-form"]');
        this.$bulkPricingLink = $('[data-reveal-id="modal-bulk-pricing"]');
        this.reviewModal = modalFactory('#modal-review-form')[0];
    }

    onReady() {
        // Remove #write_review from URL on modal close
        $(document).on('close.fndtn.reveal', () => {
            if (this.url.indexOf('#write_review') !== -1 && typeof window.history.replaceState === 'function') {
                window.history.replaceState(null, document.title, window.location.pathname);
            }
        });

        let validator;

        collapsibleFactory();

        this.productDetails = new ProductDetails($('.productView'), this.context, window.BCData.product_attributes);
        this.productDetails.setProductVariant();

        videoGallery();

        this.bulkPricingHandler();

        const $reviewForm = classifyForm('.writeReview-form');
        if ($reviewForm.length === 0) return;

        const review = new Review({ $reviewForm });

        $('body').on('click', '[data-reveal-id="modal-review-form"]', () => {
            validator = review.registerValidation(this.context);
            this.ariaDescribeReviewInputs($reviewForm);
        });

        $reviewForm.on('submit', () => {
            if (validator) {
                validator.performCheck();
                return validator.areAll('valid');
            }
            return false;
        });

        this.productReviewHandler();
        getProductOptions();

        // === START Product Description Split Script ===
        const $productDetails = $('.description-wrapper');

        // ✅ Stronger duplication guard
        if ($productDetails.attr('data-description-split') === 'true') return;

        // ✅ Mark as processed
        $productDetails.attr('data-description-split', 'true');

        const productDetailsHtml = $productDetails.html();
        const htmlChunks = productDetailsHtml.split(/<p>-{3,}<\/p>/);

        $productDetails.empty().append('<div class="desc-split-wrapper"></div>');
        const $accordion = $productDetails.find('.desc-split-wrapper');

        $.each(htmlChunks, (i, val) => {
            const $ele = $('<div/>').html(val);
            const heading = $ele.children('h3').html();
            const bodyClasses = ['desc-split-panel', 'active'];
            const titleClasses = ['toggle-title', 'active'];
            let title = 'Description';

            $ele.children('button.toggle-title').remove();

            if (heading) {
                title = heading;
                $ele.children('h3').remove();
                if (title === 'DETAILS') {
                    title = 'Details';
                }
            } else if (i > 0) {
                title = 'Details';
            }
            
            const html = $ele.html();

            $accordion.append(`
                <button class="${titleClasses.join(' ')}">${title}</button>
                <div class="${bodyClasses.join(' ')}">
                    <div class="desc-split-text">${html}</div>
                </div>
            `);
        });
        // === END Product Description Split Script ===

        this.accordionstandard();
    }

    ariaDescribeReviewInputs($form) {
        $form.find('[data-input]').each((_, input) => {
            const $input = $(input);
            const msgSpanId = `${$input.attr('name')}-msg`;
            $input.siblings('span').attr('id', msgSpanId);
            $input.attr('aria-describedby', msgSpanId);
        });
    }

    productReviewHandler() {
        if (this.url.indexOf('#write_review') !== -1) {
            this.$reviewLink.trigger('click');
        }
    }

    bulkPricingHandler() {
        if (this.url.indexOf('#bulk_pricing') !== -1) {
            this.$bulkPricingLink.trigger('click');
        }
    }
}
