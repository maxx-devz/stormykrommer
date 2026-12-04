"use strict";
(self["webpackChunkbigcommerce_cornerstone"] = self["webpackChunkbigcommerce_cornerstone"] || []).push([["assets_js_theme_product_js"],{

/***/ "./assets/js/theme/product.js"
/*!************************************!*\
  !*** ./assets/js/theme/product.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Product)
/* harmony export */ });
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _fancyapps_fancybox__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @fancyapps/fancybox */ "./node_modules/@fancyapps/fancybox/dist/jquery.fancybox.js");
/* harmony import */ var _fancyapps_fancybox__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_fancyapps_fancybox__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _page_manager__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./page-manager */ "./assets/js/theme/page-manager.js");
/* harmony import */ var _product_reviews__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./product/reviews */ "./assets/js/theme/product/reviews.js");
/* harmony import */ var _common_collapsible__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./common/collapsible */ "./assets/js/theme/common/collapsible.js");
/* harmony import */ var _common_product_details__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./common/product-details */ "./assets/js/theme/common/product-details.js");
/* harmony import */ var _product_video_gallery__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./product/video-gallery */ "./assets/js/theme/product/video-gallery.js");
/* harmony import */ var _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./common/utils/form-utils */ "./assets/js/theme/common/utils/form-utils.js");
/* harmony import */ var _global_modal__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./global/modal */ "./assets/js/theme/global/modal.js");
/* harmony import */ var _category_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./category.js */ "./assets/js/theme/category.js");
function _inheritsLoose(t, o) { t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
/*
 Import all product specific js
 */
;









var Product = /*#__PURE__*/function (_PageManager) {
  function Product(context) {
    var _this;
    _this = _PageManager.call(this, context) || this;
    _this.url = window.location.href;
    _this.$reviewLink = jquery__WEBPACK_IMPORTED_MODULE_0___default()('[data-reveal-id="modal-review-form"]');
    _this.$bulkPricingLink = jquery__WEBPACK_IMPORTED_MODULE_0___default()('[data-reveal-id="modal-bulk-pricing"]');
    _this.reviewModal = (0,_global_modal__WEBPACK_IMPORTED_MODULE_8__["default"])('#modal-review-form')[0];
    return _this;
  }
  _inheritsLoose(Product, _PageManager);
  var _proto = Product.prototype;
  _proto.accordionstandard = function accordionstandard() {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('button.toggle-title.active').each(function (i, obj) {
      var $this = jquery__WEBPACK_IMPORTED_MODULE_0___default()(obj);
      var $content = $this.next('.desc-split-panel');
      $content.css('max-height', 'none');
    });
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('button.toggle-title').on('click', function (event) {
      var $this = jquery__WEBPACK_IMPORTED_MODULE_0___default()(event.currentTarget);
      var $content = $this.next('.desc-split-panel');
      $this.toggleClass('active');
      $content.toggleClass('active');
      if ($this.hasClass('active')) {
        $content.css('max-height', 'none');
      } else {
        $content.css('max-height', 0);
      }
    });
  };
  _proto.onReady = function onReady() {
    var _this2 = this;
    // Remove #write_review from URL on modal close
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(document).on('close.fndtn.reveal', function () {
      if (_this2.url.indexOf('#write_review') !== -1 && typeof window.history.replaceState === 'function') {
        window.history.replaceState(null, document.title, window.location.pathname);
      }
    });
    var validator;
    (0,_common_collapsible__WEBPACK_IMPORTED_MODULE_4__["default"])();
    this.productDetails = new _common_product_details__WEBPACK_IMPORTED_MODULE_5__["default"](jquery__WEBPACK_IMPORTED_MODULE_0___default()('.productView'), this.context, window.BCData.product_attributes);
    this.productDetails.setProductVariant();
    (0,_product_video_gallery__WEBPACK_IMPORTED_MODULE_6__["default"])();
    this.bulkPricingHandler();
    var $reviewForm = (0,_common_utils_form_utils__WEBPACK_IMPORTED_MODULE_7__.classifyForm)('.writeReview-form');
    if ($reviewForm.length === 0) return;
    var review = new _product_reviews__WEBPACK_IMPORTED_MODULE_3__["default"]({
      $reviewForm: $reviewForm
    });
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('body').on('click', '[data-reveal-id="modal-review-form"]', function () {
      validator = review.registerValidation(_this2.context);
      _this2.ariaDescribeReviewInputs($reviewForm);
    });
    $reviewForm.on('submit', function () {
      if (validator) {
        validator.performCheck();
        return validator.areAll('valid');
      }
      return false;
    });
    this.productReviewHandler();
    (0,_category_js__WEBPACK_IMPORTED_MODULE_9__.getProductOptions)();

    // === START Product Description Split Script ===
    var $productDetails = jquery__WEBPACK_IMPORTED_MODULE_0___default()('.description-wrapper');

    // ✅ Stronger duplication guard
    if ($productDetails.attr('data-description-split') === 'true') return;

    // ✅ Mark as processed
    $productDetails.attr('data-description-split', 'true');
    var productDetailsHtml = $productDetails.html();
    var htmlChunks = productDetailsHtml.split(/<p>-{3,}<\/p>/);
    $productDetails.empty().append('<div class="desc-split-wrapper"></div>');
    var $accordion = $productDetails.find('.desc-split-wrapper');
    jquery__WEBPACK_IMPORTED_MODULE_0___default().each(htmlChunks, function (i, val) {
      var $ele = jquery__WEBPACK_IMPORTED_MODULE_0___default()('<div/>').html(val);
      var heading = $ele.children('h3').html();
      var bodyClasses = ['desc-split-panel', 'active'];
      var titleClasses = ['toggle-title', 'active'];
      var title = 'Description';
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
      var html = $ele.html();
      $accordion.append("\n                <button class=\"" + titleClasses.join(' ') + "\">" + title + "</button>\n                <div class=\"" + bodyClasses.join(' ') + "\">\n                    <div class=\"desc-split-text\">" + html + "</div>\n                </div>\n            ");
    });
    // === END Product Description Split Script ===

    this.accordionstandard();
  };
  _proto.ariaDescribeReviewInputs = function ariaDescribeReviewInputs($form) {
    $form.find('[data-input]').each(function (_, input) {
      var $input = jquery__WEBPACK_IMPORTED_MODULE_0___default()(input);
      var msgSpanId = $input.attr('name') + "-msg";
      $input.siblings('span').attr('id', msgSpanId);
      $input.attr('aria-describedby', msgSpanId);
    });
  };
  _proto.productReviewHandler = function productReviewHandler() {
    if (this.url.indexOf('#write_review') !== -1) {
      this.$reviewLink.trigger('click');
    }
  };
  _proto.bulkPricingHandler = function bulkPricingHandler() {
    if (this.url.indexOf('#bulk_pricing') !== -1) {
      this.$bulkPricingLink.trigger('click');
    }
  };
  return Product;
}(_page_manager__WEBPACK_IMPORTED_MODULE_2__["default"]);


/***/ },

/***/ "./assets/js/theme/product/video-gallery.js"
/*!**************************************************!*\
  !*** ./assets/js/theme/product/video-gallery.js ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VideoGallery: () => (/* binding */ VideoGallery),
/* harmony export */   "default": () => (/* binding */ videoGallery)
/* harmony export */ });
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
var VideoGallery = /*#__PURE__*/function () {
  function VideoGallery($element) {
    this.$player = $element.find('[data-video-player]');
    this.$videos = $element.find('[data-video-item]');
    this.currentVideo = {};
    this.bindEvents();
  }
  var _proto = VideoGallery.prototype;
  _proto.selectNewVideo = function selectNewVideo(e) {
    e.preventDefault();
    var $target = $(e.currentTarget);
    this.currentVideo = {
      id: $target.data('videoId'),
      $selectedThumb: $target
    };
    this.setMainVideo();
    this.setActiveThumb();
  };
  _proto.setMainVideo = function setMainVideo() {
    this.$player.attr('src', "//www.youtube.com/embed/" + this.currentVideo.id);
  };
  _proto.setActiveThumb = function setActiveThumb() {
    this.$videos.removeClass('is-active');
    this.currentVideo.$selectedThumb.addClass('is-active');
  };
  _proto.bindEvents = function bindEvents() {
    this.$videos.on('click', this.selectNewVideo.bind(this));
  };
  return VideoGallery;
}();
function videoGallery() {
  var pluginKey = 'video-gallery';
  var $videoGallery = $("[data-" + pluginKey + "]");
  $videoGallery.each(function (index, element) {
    var $el = $(element);
    var isInitialized = $el.data(pluginKey) instanceof VideoGallery;
    if (isInitialized) {
      return;
    }
    $el.data(pluginKey, new VideoGallery($el));
  });
}

/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc190aGVtZV9wcm9kdWN0X2pzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQ0E7QUFDQTtBQUNBLENBQXVCO0FBQ007QUFDWTtBQUNGO0FBQ2U7QUFDQTtBQUNIO0FBQ007QUFDZjtBQUNRO0FBQUEsSUFFN0JTLE9BQU8sMEJBQUFDLFlBQUE7RUF1QnhCLFNBQUFELFFBQVlFLE9BQU8sRUFBRTtJQUFBLElBQUFDLEtBQUE7SUFDakJBLEtBQUEsR0FBQUYsWUFBQSxDQUFBRyxJQUFBLE9BQU1GLE9BQU8sQ0FBQztJQUNkQyxLQUFBLENBQUtFLEdBQUcsR0FBR0MsTUFBTSxDQUFDQyxRQUFRLENBQUNDLElBQUk7SUFDL0JMLEtBQUEsQ0FBS00sV0FBVyxHQUFHbEIsNkNBQUMsQ0FBQyxzQ0FBc0MsQ0FBQztJQUM1RFksS0FBQSxDQUFLTyxnQkFBZ0IsR0FBR25CLDZDQUFDLENBQUMsdUNBQXVDLENBQUM7SUFDbEVZLEtBQUEsQ0FBS1EsV0FBVyxHQUFHYix5REFBWSxDQUFDLG9CQUFvQixDQUFDLENBQUMsQ0FBQyxDQUFDO0lBQUMsT0FBQUssS0FBQTtFQUM3RDtFQUFDUyxjQUFBLENBQUFaLE9BQUEsRUFBQUMsWUFBQTtFQUFBLElBQUFZLE1BQUEsR0FBQWIsT0FBQSxDQUFBYyxTQUFBO0VBQUFELE1BQUEsQ0EzQkRFLGlCQUFpQixHQUFqQixTQUFBQSxpQkFBaUJBLENBQUEsRUFBRztJQUNoQnhCLDZDQUFDLENBQUMsNEJBQTRCLENBQUMsQ0FBQ3lCLElBQUksQ0FBQyxVQUFDQyxDQUFDLEVBQUVDLEdBQUcsRUFBSztNQUM3QyxJQUFNQyxLQUFLLEdBQUc1Qiw2Q0FBQyxDQUFDMkIsR0FBRyxDQUFDO01BQ3BCLElBQU1FLFFBQVEsR0FBR0QsS0FBSyxDQUFDRSxJQUFJLENBQUMsbUJBQW1CLENBQUM7TUFDaERELFFBQVEsQ0FBQ0UsR0FBRyxDQUFDLFlBQVksRUFBRSxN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ZWJwYWNrOi8vYmlnY29tbWVyY2UtY29ybmVyc3RvbmUvLi9hc3NldHMvanMvdGhlbWUvcHJvZHVjdC5qcyIsIndlYnBhY2s6Ly9iaWdjb21tZXJjZS1jb3JuZXJzdG9uZS8uL2Fzc2V0cy9qcy90aGVtZS9wcm9kdWN0L3ZpZGVvLWdhbGxlcnkuanMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiBJbXBvcnQgYWxsIHByb2R1Y3Qgc3BlY2lmaWMganNcbiAqL1xuaW1wb3J0ICQgZnJvbSAnanF1ZXJ5JztcbmltcG9ydCAnQGZhbmN5YXBwcy9mYW5jeWJveCc7XG5pbXBvcnQgUGFnZU1hbmFnZXIgZnJvbSAnLi9wYWdlLW1hbmFnZXInO1xuaW1wb3J0IFJldmlldyBmcm9tICcuL3Byb2R1Y3QvcmV2aWV3cyc7XG5pbXBvcnQgY29sbGFwc2libGVGYWN0b3J5IGZyb20gJy4vY29tbW9uL2NvbGxhcHNpYmxlJztcbmltcG9ydCBQcm9kdWN0RGV0YWlscyBmcm9tICcuL2NvbW1vbi9wcm9kdWN0LWRldGFpbHMnO1xuaW1wb3J0IHZpZGVvR2FsbGVyeSBmcm9tICcuL3Byb2R1Y3QvdmlkZW8tZ2FsbGVyeSc7XG5pbXBvcnQgeyBjbGFzc2lmeUZvcm0gfSBmcm9tICcuL2NvbW1vbi91dGlscy9mb3JtLXV0aWxzJztcbmltcG9ydCBtb2RhbEZhY3RvcnkgZnJvbSAnLi9nbG9iYWwvbW9kYWwnO1xuaW1wb3J0IHsgZ2V0UHJvZHVjdE9wdGlvbnMgfSBmcm9tICcuL2NhdGVnb3J5LmpzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUHJvZHVjdCBleHRlbmRzIFBhZ2VNYW5hZ2VyIHtcblxuICAgIGFjY29yZGlvbnN0YW5kYXJkKCkge1xuICAgICAgICAkKCdidXR0b24udG9nZ2xlLXRpdGxlLmFjdGl2ZScpLmVhY2goKGksIG9iaikgPT4ge1xuICAgICAgICAgICAgY29uc3QgJHRoaXMgPSAkKG9iaik7XG4gICAgICAgICAgICBjb25zdCAkY29udGVudCA9ICR0aGlzLm5leHQoJy5kZXNjLXNwbGl0LXBhbmVsJyk7XG4gICAgICAgICAgICAkY29udGVudC5jc3MoJ21heC1oZWlnaHQnLCAnbm9uZScpO1xuICAgICAgICB9KTtcblxuICAgICAgICAkKCdidXR0b24udG9nZ2xlLXRpdGxlJykub24oJ2NsaWNrJywgKGV2ZW50KSA9PiB7XG4gICAgICAgICAgICBjb25zdCAkdGhpcyA9ICQoZXZlbnQuY3VycmVudFRhcmdldCk7XG4gICAgICAgICAgICBjb25zdCAkY29udGVudCA9ICR0aGlzLm5leHQoJy5kZXNjLXNwbGl0LXBhbmVsJyk7XG4gICAgICAgICAgICAkdGhpcy50b2dnbGVDbGFzcygnYWN0aXZlJyk7XG4gICAgICAgICAgICAkY29udGVudC50b2dnbGVDbGFzcygnYWN0aXZlJyk7XG5cbiAgICAgICAgICAgIGlmICgkdGhpcy5oYXNDbGFzcygnYWN0aXZlJykpIHtcbiAgICAgICAgICAgICAgICAkY29udGVudC5jc3MoJ21heC1oZWlnaHQnLCAnbm9uZScpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAkY29udGVudC5jc3MoJ21heC1oZWlnaHQnLCAwKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgY29uc3RydWN0b3IoY29udGV4dCkge1xuICAgICAgICBzdXBlcihjb250ZXh0KTtcbiAgICAgICAgdGhpcy51cmwgPSB3aW5kb3cubG9jYXRpb24uaHJlZjtcbiAgICAgICAgdGhpcy4kcmV2aWV3TGluayA9ICQoJ1tkYXRhLXJldmVhbC1pZD1cIm1vZGFsLXJldmlldy1mb3JtXCJdJyk7XG4gICAgICAgIHRoaXMuJGJ1bGtQcmljaW5nTGluayA9ICQoJ1tkYXRhLXJldmVhbC1pZD1cIm1vZGFsLWJ1bGstcHJpY2luZ1wiXScpO1xuICAgICAgICB0aGlzLnJldmlld01vZGFsID0gbW9kYWxGYWN0b3J5KCcjbW9kYWwtcmV2aWV3LWZvcm0nKVswXTtcbiAgICB9XG5cbiAgICBvblJlYWR5KCkge1xuICAgICAgICAvLyBSZW1vdmUgI3dyaXRlX3JldmlldyBmcm9tIFVSTCBvbiBtb2RhbCBjbG9zZVxuICAgICAgICAkKGRvY3VtZW50KS5vbignY2xvc2UuZm5kdG4ucmV2ZWFsJywgKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHRoaXMudXJsLmluZGV4T2YoJyN3cml0ZV9yZXZpZXcnKSAhPT0gLTEgJiYgdHlwZW9mIHdpbmRvdy5oaXN0b3J5LnJlcGxhY2VTdGF0ZSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgICAgICAgIHdpbmRvdy5oaXN0b3J5LnJlcGxhY2VTdGF0ZShudWxsLCBkb2N1bWVudC50aXRsZSwgd2luZG93LmxvY2F0aW9uLnBhdGhuYW1lKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgbGV0IHZhbGlkYXRvcjtcblxuICAgICAgICBjb2xsYXBzaWJsZUZhY3RvcnkoKTtcblxuICAgICAgICB0aGlzLnByb2R1Y3REZXRhaWxzID0gbmV3IFByb2R1Y3REZXRhaWxzKCQoJy5wcm9kdWN0VmlldycpLCB0aGlzLmNvbnRleHQsIHdpbmRvdy5CQ0RhdGEucHJvZHVjdF9hdHRyaWJ1dGVzKTtcbiAgICAgICAgdGhpcy5wcm9kdWN0RGV0YWlscy5zZXRQcm9kdWN0VmFyaWFudCgpO1xuXG4gICAgICAgIHZpZGVvR2FsbGVyeSgpO1xuXG4gICAgICAgIHRoaXMuYnVsa1ByaWNpbmdIYW5kbGVyKCk7XG5cbiAgICAgICAgY29uc3QgJHJldmlld0Zvcm0gPSBjbGFzc2lmeUZvcm0oJy53cml0ZVJldmlldy1mb3JtJyk7XG4gICAgICAgIGlmICgkcmV2aWV3Rm9ybS5sZW5ndGggPT09IDApIHJldHVybjtcblxuICAgICAgICBjb25zdCByZXZpZXcgPSBuZXcgUmV2aWV3KHsgJHJldmlld0Zvcm0gfSk7XG5cbiAgICAgICAgJCgnYm9keScpLm9uKCdjbGljaycsICdbZGF0YS1yZXZlYWwtaWQ9XCJtb2RhbC1yZXZpZXctZm9ybVwiXScsICgpID0+IHtcbiAgICAgICAgICAgIHZhbGlkYXRvciA9IHJldmlldy5yZWdpc3RlclZhbGlkYXRpb24odGhpcy5jb250ZXh0KTtcbiAgICAgICAgICAgIHRoaXMuYXJpYURlc2NyaWJlUmV2aWV3SW5wdXRzKCRyZXZpZXdGb3JtKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgJHJldmlld0Zvcm0ub24oJ3N1Ym1pdCcsICgpID0+IHtcbiAgICAgICAgICAgIGlmICh2YWxpZGF0b3IpIHtcbiAgICAgICAgICAgICAgICB2YWxpZGF0b3IucGVyZm9ybUNoZWNrKCk7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHZhbGlkYXRvci5hcmVBbGwoJ3ZhbGlkJyk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMucHJvZHVjdFJldmlld0hhbmRsZXIoKTtcbiAgICAgICAgZ2V0UHJvZHVjdE9wdGlvbnMoKTtcblxuICAgICAgICAvLyA9PT0gU1RBUlQgUHJvZHVjdCBEZXNjcmlwdGlvbiBTcGxpdCBTY3JpcHQgPT09XG4gICAgICAgIGNvbnN0ICRwcm9kdWN0RGV0YWlscyA9ICQoJy5kZXNjcmlwdGlvbi13cmFwcGVyJyk7XG5cbiAgICAgICAgLy8g4pyFIFN0cm9uZ2VyIGR1cGxpY2F0aW9uIGd1YXJkXG4gICAgICAgIGlmICgkcHJvZHVjdERldGFpbHMuYXR0cignZGF0YS1kZXNjcmlwdGlvbi1zcGxpdCcpID09PSAndHJ1ZScpIHJldHVybjtcblxuICAgICAgICAvLyDinIUgTWFyayBhcyBwcm9jZXNzZWRcbiAgICAgICAgJHByb2R1Y3REZXRhaWxzLmF0dHIoJ2RhdGEtZGVzY3JpcHRpb24tc3BsaXQnLCAndHJ1ZScpO1xuXG4gICAgICAgIGNvbnN0IHByb2R1Y3REZXRhaWxzSHRtbCA9ICRwcm9kdWN0RGV0YWlscy5odG1sKCk7XG4gICAgICAgIGNvbnN0IGh0bWxDaHVua3MgPSBwcm9kdWN0RGV0YWlsc0h0bWwuc3BsaXQoLzxwPi17Myx9PFxcL3A+Lyk7XG5cbiAgICAgICAgJHByb2R1Y3REZXRhaWxzLmVtcHR5KCkuYXBwZW5kKCc8ZGl2IGNsYXNzPVwiZGVzYy1zcGxpdC13cmFwcGVyXCI+PC9kaXY+Jyk7XG4gICAgICAgIGNvbnN0ICRhY2NvcmRpb24gPSAkcHJvZHVjdERldGFpbHMuZmluZCgnLmRlc2Mtc3BsaXQtd3JhcHBlcicpO1xuXG4gICAgICAgICQuZWFjaChodG1sQ2h1bmtzLCAoaSwgdmFsKSA9PiB7XG4gICAgICAgICAgICBjb25zdCAkZWxlID0gJCgnPGRpdi8+JykuaHRtbCh2YWwpO1xuICAgICAgICAgICAgY29uc3QgaGVhZGluZyA9ICRlbGUuY2hpbGRyZW4oJ2gzJykuaHRtbCgpO1xuICAgICAgICAgICAgY29uc3QgYm9keUNsYXNzZXMgPSBbJ2Rlc2Mtc3BsaXQtcGFuZWwnLCAnYWN0aXZlJ107XG4gICAgICAgICAgICBjb25zdCB0aXRsZUNsYXNzZXMgPSBbJ3RvZ2dsZS10aXRsZScsICdhY3RpdmUnXTtcbiAgICAgICAgICAgIGxldCB0aXRsZSA9ICdEZXNjcmlwdGlvbic7XG5cbiAgICAgICAgICAgICRlbGUuY2hpbGRyZW4oJ2J1dHRvbi50b2dnbGUtdGl0bGUnKS5yZW1vdmUoKTtcblxuICAgICAgICAgICAgaWYgKGhlYWRpbmcpIHtcbiAgICAgICAgICAgICAgICB0aXRsZSA9IGhlYWRpbmc7XG4gICAgICAgICAgICAgICAgJGVsZS5jaGlsZHJlbignaDMnKS5yZW1vdmUoKTtcbiAgICAgICAgICAgICAgICBpZiAodGl0bGUgPT09ICdERVRBSUxTJykge1xuICAgICAgICAgICAgICAgICAgICB0aXRsZSA9ICdEZXRhaWxzJztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2UgaWYgKGkgPiAwKSB7XG4gICAgICAgICAgICAgICAgdGl0bGUgPSAnRGV0YWlscyc7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBcbiAgICAgICAgICAgIGNvbnN0IGh0bWwgPSAkZWxlLmh0bWwoKTtcblxuICAgICAgICAgICAgJGFjY29yZGlvbi5hcHBlbmQoYFxuICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCIke3RpdGxlQ2xhc3Nlcy5qb2luKCcgJyl9XCI+JHt0aXRsZX08L2J1dHRvbj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiJHtib2R5Q2xhc3Nlcy5qb2luKCcgJyl9XCI+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJkZXNjLXNwbGl0LXRleHRcIj4ke2h0bWx9PC9kaXY+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICBgKTtcbiAgICAgICAgfSk7XG4gICAgICAgIC8vID09PSBFTkQgUHJvZHVjdCBEZXNjcmlwdGlvbiBTcGxpdCBTY3JpcHQgPT09XG5cbiAgICAgICAgdGhpcy5hY2NvcmRpb25zdGFuZGFyZCgpO1xuICAgIH1cblxuICAgIGFyaWFEZXNjcmliZVJldmlld0lucHV0cygkZm9ybSkge1xuICAgICAgICAkZm9ybS5maW5kKCdbZGF0YS1pbnB1dF0nKS5lYWNoKChfLCBpbnB1dCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgJGlucHV0ID0gJChpbnB1dCk7XG4gICAgICAgICAgICBjb25zdCBtc2dTcGFuSWQgPSBgJHskaW5wdXQuYXR0cignbmFtZScpfS1tc2dgO1xuICAgICAgICAgICAgJGlucHV0LnNpYmxpbmdzKCdzcGFuJykuYXR0cignaWQnLCBtc2dTcGFuSWQpO1xuICAgICAgICAgICAgJGlucHV0LmF0dHIoJ2FyaWEtZGVzY3JpYmVkYnknLCBtc2dTcGFuSWQpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBwcm9kdWN0UmV2aWV3SGFuZGxlcigpIHtcbiAgICAgICAgaWYgKHRoaXMudXJsLmluZGV4T2YoJyN3cml0ZV9yZXZpZXcnKSAhPT0gLTEpIHtcbiAgICAgICAgICAgIHRoaXMuJHJldmlld0xpbmsudHJpZ2dlcignY2xpY2snKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGJ1bGtQcmljaW5nSGFuZGxlcigpIHtcbiAgICAgICAgaWYgKHRoaXMudXJsLmluZGV4T2YoJyNidWxrX3ByaWNpbmcnKSAhPT0gLTEpIHtcbiAgICAgICAgICAgIHRoaXMuJGJ1bGtQcmljaW5nTGluay50cmlnZ2VyKCdjbGljaycpO1xuICAgICAgICB9XG4gICAgfVxufVxuIiwiZXhwb3J0IGNsYXNzIFZpZGVvR2FsbGVyeSB7XG4gICAgY29uc3RydWN0b3IoJGVsZW1lbnQpIHtcbiAgICAgICAgdGhpcy4kcGxheWVyID0gJGVsZW1lbnQuZmluZCgnW2RhdGEtdmlkZW8tcGxheWVyXScpO1xuICAgICAgICB0aGlzLiR2aWRlb3MgPSAkZWxlbWVudC5maW5kKCdbZGF0YS12aWRlby1pdGVtXScpO1xuICAgICAgICB0aGlzLmN1cnJlbnRWaWRlbyA9IHt9O1xuICAgICAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB9XG5cbiAgICBzZWxlY3ROZXdWaWRlbyhlKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcblxuICAgICAgICBjb25zdCAkdGFyZ2V0ID0gJChlLmN1cnJlbnRUYXJnZXQpO1xuXG4gICAgICAgIHRoaXMuY3VycmVudFZpZGVvID0ge1xuICAgICAgICAgICAgaWQ6ICR0YXJnZXQuZGF0YSgndmlkZW9JZCcpLFxuICAgICAgICAgICAgJHNlbGVjdGVkVGh1bWI6ICR0YXJnZXQsXG4gICAgICAgIH07XG5cbiAgICAgICAgdGhpcy5zZXRNYWluVmlkZW8oKTtcbiAgICAgICAgdGhpcy5zZXRBY3RpdmVUaHVtYigpO1xuICAgIH1cblxuICAgIHNldE1haW5WaWRlbygpIHtcbiAgICAgICAgdGhpcy4kcGxheWVyLmF0dHIoJ3NyYycsIGAvL3d3dy55b3V0dWJlLmNvbS9lbWJlZC8ke3RoaXMuY3VycmVudFZpZGVvLmlkfWApO1xuICAgIH1cblxuICAgIHNldEFjdGl2ZVRodW1iKCkge1xuICAgICAgICB0aGlzLiR2aWRlb3MucmVtb3ZlQ2xhc3MoJ2lzLWFjdGl2ZScpO1xuICAgICAgICB0aGlzLmN1cnJlbnRWaWRlby4kc2VsZWN0ZWRUaHVtYi5hZGRDbGFzcygnaXMtYWN0aXZlJyk7XG4gICAgfVxuXG4gICAgYmluZEV2ZW50cygpIHtcbiAgICAgICAgdGhpcy4kdmlkZW9zLm9uKCdjbGljaycsIHRoaXMuc2VsZWN0TmV3VmlkZW8uYmluZCh0aGlzKSk7XG4gICAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiB2aWRlb0dhbGxlcnkoKSB7XG4gICAgY29uc3QgcGx1Z2luS2V5ID0gJ3ZpZGVvLWdhbGxlcnknO1xuICAgIGNvbnN0ICR2aWRlb0dhbGxlcnkgPSAkKGBbZGF0YS0ke3BsdWdpbktleX1dYCk7XG5cbiAgICAkdmlkZW9HYWxsZXJ5LmVhY2goKGluZGV4LCBlbGVtZW50KSA9PiB7XG4gICAgICAgIGNvbnN0ICRlbCA9ICQoZWxlbWVudCk7XG4gICAgICAgIGNvbnN0IGlzSW5pdGlhbGl6ZWQgPSAkZWwuZGF0YShwbHVnaW5LZXkpIGluc3RhbmNlb2YgVmlkZW9HYWxsZXJ5O1xuXG4gICAgICAgIGlmIChpc0luaXRpYWxpemVkKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICAkZWwuZGF0YShwbHVnaW5LZXksIG5ldyBWaWRlb0dhbGxlcnkoJGVsKSk7XG4gICAgfSk7XG59XG4iXSwibmFtZXMiOlsiJCIsIlBhZ2VNYW5hZ2VyIiwiUmV2aWV3IiwiY29sbGFwc2libGVGYWN0b3J5IiwiUHJvZHVjdERldGFpbHMiLCJ2aWRlb0dhbGxlcnkiLCJjbGFzc2lmeUZvcm0iLCJtb2RhbEZhY3RvcnkiLCJnZXRQcm9kdWN0T3B0aW9ucyIsIlByb2R1Y3QiLCJfUGFnZU1hbmFnZXIiLCJjb250ZXh0IiwiX3RoaXMiLCJjYWxsIiwidXJsIiwid2luZG93IiwibG9jYXRpb24iLCJocmVmIiwiJHJldmlld0xpbmsiLCIkYnVsa1ByaWNpbmdMaW5rIiwicmV2aWV3TW9kYWwiLCJfaW5oZXJpdHNMb29zZSIsIl9wcm90byIsInByb3RvdHlwZSIsImFjY29yZGlvbnN0YW5kYXJkIiwiZWFjaCIsImkiLCJvYmoiLCIkdGhpcyIsIiRjb250ZW50IiwibmV4dCIsImNzcyIsIm9uIiwiZXZlbnQiLCJjdXJyZW50VGFyZ2V0IiwidG9nZ2xlQ2xhc3MiLCJoYXNDbGFzcyIsIm9uUmVhZHkiLCJfdGhpczIiLCJkb2N1bWVudCIsImluZGV4T2YiLCJoaXN0b3J5IiwicmVwbGFjZVN0YXRlIiwidGl0bGUiLCJwYXRobmFtZSIsInZhbGlkYXRvciIsInByb2R1Y3REZXRhaWxzIiwiQkNEYXRhIiwicHJvZHVjdF9hdHRyaWJ1dGVzIiwic2V0UHJvZHVjdFZhcmlhbnQiLCJidWxrUHJpY2luZ0hhbmRsZXIiLCIkcmV2aWV3Rm9ybSIsImxlbmd0aCIsInJldmlldyIsInJlZ2lzdGVyVmFsaWRhdGlvbiIsImFyaWFEZXNjcmliZVJldmlld0lucHV0cyIsInBlcmZvcm1DaGVjayIsImFyZUFsbCIsInByb2R1Y3RSZXZpZXdIYW5kbGVyIiwiJHByb2R1Y3REZXRhaWxzIiwiYXR0ciIsInByb2R1Y3REZXRhaWxzSHRtbCIsImh0bWwiLCJodG1sQ2h1bmtzIiwic3BsaXQiLCJlbXB0eSIsImFwcGVuZCIsIiRhY2NvcmRpb24iLCJmaW5kIiwidmFsIiwiJGVsZSIsImhlYWRpbmciLCJjaGlsZHJlbiIsImJvZHlDbGFzc2VzIiwidGl0bGVDbGFzc2VzIiwicmVtb3ZlIiwiam9pbiIsIiRmb3JtIiwiXyIsImlucHV0IiwiJGlucHV0IiwibXNnU3BhbklkIiwic2libGluZ3MiLCJ0cmlnZ2VyIiwiZGVmYXVsdCIsIlZpZGVvR2FsbGVyeSIsIiRlbGVtZW50IiwiJHBsYXllciIsIiR2aWRlb3MiLCJjdXJyZW50VmlkZW8iLCJiaW5kRXZlbnRzIiwic2VsZWN0TmV3VmlkZW8iLCJlIiwicHJldmVudERlZmF1bHQiLCIkdGFyZ2V0IiwiaWQiLCJkYXRhIiwiJHNlbGVjdGVkVGh1bWIiLCJzZXRNYWluVmlkZW8iLCJzZXRBY3RpdmVUaHVtYiIsInJlbW92ZUNsYXNzIiwiYWRkQ2xhc3MiLCJiaW5kIiwicGx1Z2luS2V5IiwiJHZpZGVvR2FsbGVyeSIsImluZGV4IiwiZWxlbWVudCIsIiRlbCIsImlzSW5pdGlhbGl6ZWQiXSwic291cmNlUm9vdCI6IiJ9