/**
 * navigation.js — Smooth internal anchor scrolling and responsive inner-page menu toggle.
 */
(function (global) {
  'use strict';

  function initNavigation() {
    var anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(function (anchor) {
      anchor.addEventListener('click', function (event) {
        var href = anchor.getAttribute('href');
        if (!href || href === '#') {
          return;
        }
        var target = document.querySelector(href);
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    var menuBtn = document.querySelector('[data-menu-toggle]');
    var mobileNav = document.getElementById('inner-mobile-nav');
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener('click', function () {
        var isOpen = mobileNav.classList.toggle('is-open');
        menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }
  }

  global.MarenNavigation = {
    initNavigation: initNavigation
  };
})(window);
