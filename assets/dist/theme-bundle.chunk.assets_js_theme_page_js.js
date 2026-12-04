"use strict";
(self["webpackChunkbigcommerce_cornerstone"] = self["webpackChunkbigcommerce_cornerstone"] || []).push([["assets_js_theme_page_js"],{

/***/ "./assets/js/theme/page.js"
/*!*********************************!*\
  !*** ./assets/js/theme/page.js ***!
  \*********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Page)
/* harmony export */ });
/* harmony import */ var _page_manager__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./page-manager */ "./assets/js/theme/page-manager.js");
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
function _inheritsLoose(t, o) { t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;

var Page = /*#__PURE__*/function (_PageManager) {
  function Page() {
    return _PageManager.apply(this, arguments) || this;
  }
  _inheritsLoose(Page, _PageManager);
  var _proto = Page.prototype;
  _proto.defaultImage = function defaultImage(html) {
    if ($('.page-15').length > 0 || $('.pet-lander').length > 0) {
      var $card = $(html);
      var $swatches = $card.find('.swatch-options');
      if (!$swatches.find('li').length) {
        var src = $card.find('.card-image').data('src');
        var newList = "<li><span class=\"form-option-swatch\"><span class=\"form-option-variant form-option-variant--pattern\" style=\"background-image: url('" + src + "');\"></span></span></li>";
        $card.find('.swatch-options').addClass('swatch-default');
        $card.find('.swatch-options').append(newList);
      }
      return $card;
    }
  };
  _proto.before = function before(next) {
    var _this = this;
    if ($('.pet-lander').length > 0) {
      var $petLine = $('.pet-line');
      if ($petLine.length) {
        // Do a little sanitation and remove whitespace assuming user error
        var $ul = $petLine.find('.productGrid');
        var productString = $ul.data('product-ids').toString().replace(' ', '');
        var productIDs = productString.split(',');
        $.each(productIDs, function (i, val) {
          console.log(val);
          _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_1__["default"].api.product.getById(val, {
            template: 'products/card-single',
            quickview: false
          }, function (err, response) {
            var $card = _this.defaultImage(response);
            $ul.append($card);
          });
        });
      }
      var $dogBed = $('.dog-bed');
      if ($dogBed.length) {
        // Do a little sanitation and remove whitespace assuming user error
        var _$ul = $dogBed.find('.productGrid');
        var _productString = _$ul.data('product-ids').toString().replace(' ', '');
        var _productIDs = _productString.split(',');
        $.each(_productIDs, function (i, val) {
          _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_1__["default"].api.product.getById(val, {
            template: 'products/card-single',
            quickview: false
          }, function (err, response) {
            var $card = _this.defaultImage(response);
            _$ul.append($card);
          });
        });
      }
    }
    if ($('.merrell-stormy-lander').length > 0) {
      var $merrellLander = $('.merrell-sk-line');
      if ($merrellLander.length) {
        // Do a little sanitation and remove whitespace assuming user error
        var _productString2 = '383,384,385,386';
        var _productIDs2 = _productString2.split(',');
        $.each(_productIDs2, function (i, val) {
          _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_1__["default"].api.product.getById(val, {
            template: 'products/card-single',
            quickview: false
          }, function (err, response) {
            $merrellLander.find('.productGrid').append(response);
            var currentProduct = $("article.card[data-pid=" + val + "]");
            var $ul = $(currentProduct);
            var numSwatches = $ul.find('li').length;
            if (numSwatches <= 1) {
              numSwatches = 1;
            }
            currentProduct.find('.styles-available').text(numSwatches + " Color(s) Available");
            currentProduct.find('.swatch-options').remove();
          });
        });
      }
    }
    if ($('.landing-page-2012').length > 0) {
      var $categoryHoliday1 = $('.landing-four-col-2012');
      if ($categoryHoliday1.length) {
        // Do a little sanitation and remove whitespace assuming user error
        var _productString3 = '572,125,495,183';
        var _productIDs3 = _productString3.split(',');
        $.each(_productIDs3, function (i, val) {
          _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_1__["default"].api.product.getById(val, {
            template: 'products/card-single',
            quickview: false
          }, function (err, response) {
            $categoryHoliday1.find('.productGrid').append(response);
            var currentProduct = $("article.card[data-pid=" + val + "]");
            var $ul = $(currentProduct);
            var numSwatches = $ul.find('li').length;
            if (numSwatches <= 1) {
              numSwatches = 1;
            }
            currentProduct.find('.styles-available').text(numSwatches + " Color(s) Available");
            currentProduct.find('.swatch-options').remove();
          });
        });
      }
    }
    next();
  };
  _proto.loaded = function loaded(next) {
    next();
  };
  _proto.after = function after(next) {
    next();
  };
  return Page;
}(_page_manager__WEBPACK_IMPORTED_MODULE_0__["default"]);


/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc190aGVtZV9wYWdlX2pzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLENBQXlDO0FBQ007QUFBQSxJQUUxQkUsSUFBSSwwQkFBQUMsWUFBQTtFQUFBLFNBQUFELEtBQUE7SUFBQSxPQUFBQyxZQUFBLENBQUFDLEtBQUEsT0FBQUMsU0FBQTtFQUFBO0VBQUFDLGNBQUEsQ0FBQUosSUFBQSxFQUFBQyxZQUFBO0VBQUEsSUFBQUksTUFBQSxHQUFBTCxJQUFBLENBQUFNLFNBQUE7RUFBQUQsTUFBQSxDQUVyQkUsWUFBWSxHQUFaLFNBQUFBLFlBQVlBLENBQUNDLElBQUksRUFBRTtJQUNmLElBQUlDLENBQUMsQ0FBQyxVQUFVLENBQUMsQ0FBQ0MsTUFBTSxHQUFHLENBQUMsSUFBSUQsQ0FBQyxDQUFDLGFBQWEsQ0FBQyxDQUFDQyxNQUFNLEdBQUcsQ0FBQyxFQUFFO01BQ3pELElBQU1DLEtBQUssR0FBR0YsQ0FBQyxDQUFDRCxJQUFJLENBQUM7TUFDckIsSUFBTUksU0FBUyxHQUFHRCxLQUFLLENBQUNFLElBQUksQ0FBQyxpQkFBaUIsQ0FBQztNQUMvQyxJQUFJLENBQUNELFNBQVMsQ0FBQ0MsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDSCxNQUFNLEVBQUU7UUFDOUIsSUFBTUksR0FBRyxHQUFHSCxLQUFLLENBQUNFLElBQUksQ0FBQyxhQUFhLENBQUMsQ0FBQ0UsSUFBSSxDQUFDLEtBQUssQ0FBQztRQUNqRCxJQUFNQyxPQUFPLCtJQUF3SUYsR0FBRyw4QkFBMEI7UUFDbExILEtBQUssQ0FBQ0UsSUFBSSxDQUFDLGlCQUFpQixDQUFDLENBQUNJLFFBQVEsQ0FBQyxnQkFBZ0IsQ0FBQztRQUN4RE4sS0FBSyxDQUFDRSxJQUFJLENBQUMsaUJBQWlCLENBQUMsQ0FBQ0ssTUFBTSxDQUFDRixPQUFPLENBQUM7TUFDakQ7TUFDQSxPQUFPTCxLQUFLO0lBQ2hCO0VBQ0osQ0FBQztFQUFBTixNQUFBLENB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LEVBQUUsc0JBQXNCO1lBQUVDLFNBQVMsRUFBRTtVQUFNLENBQUMsRUFBRSxVQUFDQyxHQUFHLEVBQUVDLFFBQVEsRUFBSztZQUN0R08saUJBQWlCLENBQUNsQyxJQUFJLENBQUMsY0FBYyxDQUFDLENBQUNLLE1BQU0sQ0FBQ3NCLFFBQVEsQ0FBQztZQUN2RCxJQUFNRyxjQUFjLEdBQUdsQyxDQUFDLDRCQUEwQnNCLEdBQUcsTUFBRyxDQUFDO1lBQ3pELElBQU1SLEdBQUcsR0FBR2QsQ0FBQyxDQUFDa0MsY0FBYyxDQUFDO1lBQzdCLElBQUlDLFdBQVcsR0FBR3JCLEdBQUcsQ0FBQ1YsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDSCxNQUFNO1lBQ3ZDLElBQUlrQyxXQUFXLElBQUksQ0FBQyxFQUFFO2NBQUVBLFdBQVcsR0FBRyxDQUFDO1lBQUU7WUFDekNELGNBQWMsQ0FBQzlCLElBQUksQ0FBQyxtQkFBbUIsQ0FBQyxDQUFDZ0MsSUFBSSxDQUFJRCxXQUFXLHdCQUFxQixDQUFDO1lBQ2xGRCxjQUFjLENBQUM5QixJQUFJLENBQUMsaUJBQWlCLENBQUMsQ0FBQ2lDLE1BQU0sQ0FBQyxDQUFDO1VBQ25ELENBQUMsQ0FBQztRQUNOLENBQUMsQ0FBQztNQUNOO0lBRUo7SUFDQTFCLElBQUksQ0FBQyxDQUFDO0VBQ1YsQ0FBQztFQUFBZixNQUFBLENBRUQyQyxNQUFNLEdBQU4sU0FBQUEsTUFBTUEsQ0FBQzVCLElBQUksRUFBRTtJQUNUQSxJQUFJLENBQUMsQ0FBQztFQUNWLENBQUM7RUFBQWYsTUFBQSxDQUVENEMsS0FBSyxHQUFMLFNBQUFBLEtBQUtBLENBQUM3QixJQUFJLEVBQUU7SUFDUkEsSUFBSSxDQUFDLENBQUM7RUFDVixDQUFDO0VBQUEsT0FBQXBCLElBQUE7QUFBQSxFQS9GNkJGLHFEQUFXIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vYmlnY29tbWVyY2UtY29ybmVyc3RvbmUvLi9hc3NldHMvanMvdGhlbWUvcGFnZS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgUGFnZU1hbmFnZXIgZnJvbSAnLi9wYWdlLW1hbmFnZXInO1xuaW1wb3J0IHV0aWxzIGZyb20gJ0BiaWdjb21tZXJjZS9zdGVuY2lsLXV0aWxzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUGFnZSBleHRlbmRzIFBhZ2VNYW5hZ2VyIHtcblxuICAgIGRlZmF1bHRJbWFnZShodG1sKSB7XG4gICAgICAgIGlmICgkKCcucGFnZS0xNScpLmxlbmd0aCA+IDAgfHwgJCgnLnBldC1sYW5kZXInKS5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICBjb25zdCAkY2FyZCA9ICQoaHRtbCk7XG4gICAgICAgICAgICBjb25zdCAkc3dhdGNoZXMgPSAkY2FyZC5maW5kKCcuc3dhdGNoLW9wdGlvbnMnKTtcbiAgICAgICAgICAgIGlmICghJHN3YXRjaGVzLmZpbmQoJ2xpJykubGVuZ3RoKSB7XG4gICAgICAgICAgICAgICAgY29uc3Qgc3JjID0gJGNhcmQuZmluZCgnLmNhcmQtaW1hZ2UnKS5kYXRhKCdzcmMnKTtcbiAgICAgICAgICAgICAgICBjb25zdCBuZXdMaXN0ID0gYDxsaT48c3BhbiBjbGFzcz1cImZvcm0tb3B0aW9uLXN3YXRjaFwiPjxzcGFuIGNsYXNzPVwiZm9ybS1vcHRpb24tdmFyaWFudCBmb3JtLW9wdGlvbi12YXJpYW50LS1wYXR0ZXJuXCIgc3R5bGU9XCJiYWNrZ3JvdW5kLWltYWdlOiB1cmwoJyR7c3JjfScpO1wiPjwvc3Bhbj48L3NwYW4+PC9saT5gO1xuICAgICAgICAgICAgICAgICRjYXJkLmZpbmQoJy5zd2F0Y2gtb3B0aW9ucycpLmFkZENsYXNzKCdzd2F0Y2gtZGVmYXVsdCcpO1xuICAgICAgICAgICAgICAgICRjYXJkLmZpbmQoJy5zd2F0Y2gtb3B0aW9ucycpLmFwcGVuZChuZXdMaXN0KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiAkY2FyZDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGJlZm9yZShuZXh0KSB7XG4gICAgICAgIGlmICgkKCcucGV0LWxhbmRlcicpLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgIGNvbnN0ICRwZXRMaW5lID0gJCgnLnBldC1saW5lJyk7XG4gICAgICAgICAgICBpZiAoJHBldExpbmUubGVuZ3RoKSB7XG4gICAgICAgICAgICAgICAgLy8gRG8gYSBsaXR0bGUgc2FuaXRhdGlvbiBhbmQgcmVtb3ZlIHdoaXRlc3BhY2UgYXNzdW1pbmcgdXNlciBlcnJvclxuICAgICAgICAgICAgICAgIGNvbnN0ICR1bCA9ICRwZXRMaW5lLmZpbmQoJy5wcm9kdWN0R3JpZCcpO1xuICAgICAgICAgICAgICAgIGNvbnN0IHByb2R1Y3RTdHJpbmcgPSAkdWwuZGF0YSgncHJvZHVjdC1pZHMnKS50b1N0cmluZygpLnJlcGxhY2UoJyAnLCAnJyk7XG4gICAgICAgICAgICAgICAgY29uc3QgcHJvZHVjdElEcyA9IHByb2R1Y3RTdHJpbmcuc3BsaXQoJywnKTtcbiAgICAgICAgICAgICAgICAkLmVhY2gocHJvZHVjdElEcywgKGksIHZhbCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyh2YWwpO1xuICAgICAgICAgICAgICAgICAgICB1dGlscy5hcGkucHJvZHVjdC5nZXRCeUlkKHZhbCwgeyB0ZW1wbGF0ZTogJ3Byb2R1Y3RzL2NhcmQtc2luZ2xlJywgcXVpY2t2aWV3OiBmYWxzZSB9LCAoZXJyLCByZXNwb25zZSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgJGNhcmQgPSB0aGlzLmRlZmF1bHRJbWFnZShyZXNwb25zZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAkdWwuYXBwZW5kKCRjYXJkKTtcbiAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjb25zdCAkZG9nQmVkID0gJCgnLmRvZy1iZWQnKTtcbiAgICAgICAgICAgIGlmICgkZG9nQmVkLmxlbmd0aCkge1xuICAgICAgICAgICAgICAgIC8vIERvIGEgbGl0dGxlIHNhbml0YXRpb24gYW5kIHJlbW92ZSB3aGl0ZXNwYWNlIGFzc3VtaW5nIHVzZXIgZXJyb3JcbiAgICAgICAgICAgICAgICBjb25zdCAkdWwgPSAkZG9nQmVkLmZpbmQoJy5wcm9kdWN0R3JpZCcpO1xuICAgICAgICAgICAgICAgIGNvbnN0IHByb2R1Y3RTdHJpbmcgPSAkdWwuZGF0YSgncHJvZHVjdC1pZHMnKS50b1N0cmluZygpLnJlcGxhY2UoJyAnLCAnJyk7XG4gICAgICAgICAgICAgICAgY29uc3QgcHJvZHVjdElEcyA9IHByb2R1Y3RTdHJpbmcuc3BsaXQoJywnKTtcbiAgICAgICAgICAgICAgICAkLmVhY2gocHJvZHVjdElEcywgKGksIHZhbCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICB1dGlscy5hcGkucHJvZHVjdC5nZXRCeUlkKHZhbCwgeyB0ZW1wbGF0ZTogJ3Byb2R1Y3RzL2NhcmQtc2luZ2xlJywgcXVpY2t2aWV3OiBmYWxzZSB9LCAoZXJyLCByZXNwb25zZSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgJGNhcmQgPSB0aGlzLmRlZmF1bHRJbWFnZShyZXNwb25zZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAkdWwuYXBwZW5kKCRjYXJkKTtcbiAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCQoJy5tZXJyZWxsLXN0b3JteS1sYW5kZXInKS5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICBjb25zdCAkbWVycmVsbExhbmRlciA9ICQoJy5tZXJyZWxsLXNrLWxpbmUnKTtcbiAgICAgICAgICAgIGlmICgkbWVycmVsbExhbmRlci5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICAvLyBEbyBhIGxpdHRsZSBzYW5pdGF0aW9uIGFuZCByZW1vdmUgd2hpdGVzcGFjZSBhc3N1bWluZyB1c2VyIGVycm9yXG4gICAgICAgICAgICAgICAgY29uc3QgcHJvZHVjdFN0cmluZyA9ICczODMsMzg0LDM4NSwzODYnO1xuICAgICAgICAgICAgICAgIGNvbnN0IHByb2R1Y3RJRHMgPSBwcm9kdWN0U3RyaW5nLnNwbGl0KCcsJyk7XG4gICAgICAgICAgICAgICAgJC5lYWNoKHByb2R1Y3RJRHMsIChpLCB2YWwpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgdXRpbHMuYXBpLnByb2R1Y3QuZ2V0QnlJZCh2YWwsIHsgdGVtcGxhdGU6ICdwcm9kdWN0cy9jYXJkLXNpbmdsZScsIHF1aWNrdmlldzogZmFsc2UgfSwgKGVyciwgcmVzcG9uc2UpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICRtZXJyZWxsTGFuZGVyLmZpbmQoJy5wcm9kdWN0R3JpZCcpLmFwcGVuZChyZXNwb25zZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBjdXJyZW50UHJvZHVjdCA9ICQoYGFydGljbGUuY2FyZFtkYXRhLXBpZD0ke3ZhbH1dYCk7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCAkdWwgPSAkKGN1cnJlbnRQcm9kdWN0KTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGxldCBudW1Td2F0Y2hlcyA9ICR1bC5maW5kKCdsaScpLmxlbmd0aDtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChudW1Td2F0Y2hlcyA8PSAxKSB7IG51bVN3YXRjaGVzID0gMTsgfVxuICAgICAgICAgICAgICAgICAgICAgICAgY3VycmVudFByb2R1Y3QuZmluZCgnLnN0eWxlcy1hdmFpbGFibGUnKS50ZXh0KGAke251bVN3YXRjaGVzfSBDb2xvcihzKSBBdmFpbGFibGVgKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGN1cnJlbnRQcm9kdWN0LmZpbmQoJy5zd2F0Y2gtb3B0aW9ucycpLnJlbW92ZSgpO1xuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmICgkKCcubGFuZGluZy1wYWdlLTIwMTInKS5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICBjb25zdCAkY2F0ZWdvcnlIb2xpZGF5MSA9ICQoJy5sYW5kaW5nLWZvdXItY29sLTIwMTInKTtcbiAgICAgICAgICAgIGlmICgkY2F0ZWdvcnlIb2xpZGF5MS5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICAvLyBEbyBhIGxpdHRsZSBzYW5pdGF0aW9uIGFuZCByZW1vdmUgd2hpdGVzcGFjZSBhc3N1bWluZyB1c2VyIGVycm9yXG4gICAgICAgICAgICAgICAgY29uc3QgcHJvZHVjdFN0cmluZyA9ICc1NzIsMTI1LDQ5NSwxODMnO1xuICAgICAgICAgICAgICAgIGNvbnN0IHByb2R1Y3RJRHMgPSBwcm9kdWN0U3RyaW5nLnNwbGl0KCcsJyk7XG4gICAgICAgICAgICAgICAgJC5lYWNoKHByb2R1Y3RJRHMsIChpLCB2YWwpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgdXRpbHMuYXBpLnByb2R1Y3QuZ2V0QnlJZCh2YWwsIHsgdGVtcGxhdGU6ICdwcm9kdWN0cy9jYXJkLXNpbmdsZScsIHF1aWNrdmlldzogZmFsc2UgfSwgKGVyciwgcmVzcG9uc2UpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICRjYXRlZ29yeUhvbGlkYXkxLmZpbmQoJy5wcm9kdWN0R3JpZCcpLmFwcGVuZChyZXNwb25zZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBjdXJyZW50UHJvZHVjdCA9ICQoYGFydGljbGUuY2FyZFtkYXRhLXBpZD0ke3ZhbH1dYCk7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCAkdWwgPSAkKGN1cnJlbnRQcm9kdWN0KTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGxldCBudW1Td2F0Y2hlcyA9ICR1bC5maW5kKCdsaScpLmxlbmd0aDtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChudW1Td2F0Y2hlcyA8PSAxKSB7IG51bVN3YXRjaGVzID0gMTsgfVxuICAgICAgICAgICAgICAgICAgICAgICAgY3VycmVudFByb2R1Y3QuZmluZCgnLnN0eWxlcy1hdmFpbGFibGUnKS50ZXh0KGAke251bVN3YXRjaGVzfSBDb2xvcihzKSBBdmFpbGFibGVgKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGN1cnJlbnRQcm9kdWN0LmZpbmQoJy5zd2F0Y2gtb3B0aW9ucycpLnJlbW92ZSgpO1xuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG4gICAgICAgIG5leHQoKTtcbiAgICB9XG5cbiAgICBsb2FkZWQobmV4dCkge1xuICAgICAgICBuZXh0KCk7XG4gICAgfVxuXG4gICAgYWZ0ZXIobmV4dCkge1xuICAgICAgICBuZXh0KCk7XG4gICAgfVxuXG59XG4iXSwibmFtZXMiOlsiUGFnZU1hbmFnZXIiLCJ1dGlscyIsIlBhZ2UiLCJfUGFnZU1hbmFnZXIiLCJhcHBseSIsImFyZ3VtZW50cyIsIl9pbmhlcml0c0xvb3NlIiwiX3Byb3RvIiwicHJvdG90eXBlIiwiZGVmYXVsdEltYWdlIiwiaHRtbCIsIiQiLCJsZW5ndGgiLCIkY2FyZCIsIiRzd2F0Y2hlcyIsImZpbmQiLCJzcmMiLCJkYXRhIiwibmV3TGlzdCIsImFkZENsYXNzIiwiYXBwZW5kIiwiYmVmb3JlIiwibmV4dCIsIl90aGlzIiwiJHBldExpbmUiLCIkdWwiLCJwcm9kdWN0U3RyaW5nIiwidG9TdHJpbmciLCJyZXBsYWNlIiwicHJvZHVjdElEcyIsInNwbGl0IiwiZWFjaCIsImkiLCJ2YWwiLCJjb25zb2xlIiwibG9nIiwiYXBpIiwicHJvZHVjdCIsImdldEJ5SWQiLCJ0ZW1wbGF0ZSIsInF1aWNrdmlldyIsImVyciIsInJlc3BvbnNlIiwiJGRvZ0JlZCIsIiRtZXJyZWxsTGFuZGVyIiwiY3VycmVudFByb2R1Y3QiLCJudW1Td2F0Y2hlcyIsInRleHQiLCJyZW1vdmUiLCIkY2F0ZWdvcnlIb2xpZGF5MSIsImxvYWRlZCIsImFmdGVyIiwiZGVmYXVsdCJdLCJzb3VyY2VSb290IjoiIn0=