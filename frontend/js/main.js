/**
 * main.js — Application entry point across all 8 MAREN pages.
 */
(function (global) {
  'use strict';

  function bootstrap() {
    if (global.MarenTheme) {
      global.MarenTheme.initTheme();
    }
    if (global.MarenStore) {
      global.MarenStore.syncCartBadges();
      global.MarenStore.syncAccountLinks();
    }
    if (global.MarenNavigation) {
      global.MarenNavigation.initNavigation();
    }
    if (global.MarenInteractions) {
      if (typeof global.MarenInteractions.initHeroScroll === 'function') {
        global.MarenInteractions.initHeroScroll();
      }
      if (typeof global.MarenInteractions.initCollectionsShowcase === 'function') {
        global.MarenInteractions.initCollectionsShowcase();
      }
      global.MarenInteractions.initFaqAccordion();
      global.MarenInteractions.initTestimonialCarousel();
      global.MarenInteractions.initBoutiqueShowcase();
    }
    if (global.MarenShop && typeof global.MarenShop.init === 'function') {
      global.MarenShop.init();
    }
    if (global.MarenProduct && typeof global.MarenProduct.init === 'function') {
      global.MarenProduct.init();
    }
    if (global.MarenManage && typeof global.MarenManage.init === 'function') {
      global.MarenManage.init();
    }
    if (global.MarenCart && typeof global.MarenCart.init === 'function') {
      global.MarenCart.init();
    }
    if (global.MarenAuth && typeof global.MarenAuth.init === 'function') {
      global.MarenAuth.init();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})(window);
