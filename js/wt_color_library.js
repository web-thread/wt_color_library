/**
 * @file
 * JS to apply background colors OR gradients.
 */

(function (Drupal) {
  'use strict';
  
  Drupal.behaviors.wtColorLibrary = {
    attach: function (context, settings) {
      const swatches = context.querySelectorAll('span[data-wtcolorlibrary]');

      swatches.forEach(function (swatch) {
        const value = swatch.getAttribute('data-wtcolorlibrary');
        
        if (value) {
          // KEY CHANGE: usage of 'background' instead of 'backgroundColor'.
          // 'background' property supports both Hex colors (#fff) 
          // AND Gradients (linear-gradient(...)).
          swatch.style.background = value;
        }
      });
    }
  };
})(Drupal);