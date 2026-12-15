/**
 * theme.js — Resolves and persists Light / Dark theme across all 8 MAREN pages.
 * Priority: ?theme=light|dark -> localStorage ('maren_theme') -> OS prefers-color-scheme.
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'maren_theme';

  function getUrlThemeOverride() {
    try {
      var params = new URLSearchParams(global.location.search);
      var param = params.get('theme');
      if (param === 'light' || param === 'dark') {
        return param;
      }
    } catch (err) {
      /* Ignore URL parsing errors */
    }
    return null;
  }

  function getSavedTheme() {
    try {
      var saved = global.localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch (err) {
      /* Ignore storage access restrictions */
    }
    return null;
  }

  function saveTheme(theme) {
    try {
      global.localStorage.setItem(STORAGE_KEY, theme);
    } catch (err) {
      /* Ignore storage quota errors */
    }
  }

  function resolveTheme() {
    var override = getUrlThemeOverride();
    if (override) {
      saveTheme(override);
      return override;
    }
    var saved = getSavedTheme();
    if (saved) {
      return saved;
    }
    if (global.matchMedia && global.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
    return 'dark';
  }

  function syncThemeIcons(theme) {
    var icons = document.querySelectorAll('img[data-theme-icon]');
    icons.forEach(function (img) {
      var target = theme === 'light' ? img.getAttribute('data-light-src') : img.getAttribute('data-dark-src');
      if (target && img.getAttribute('src') !== target) {
        img.setAttribute('src', target);
      }
    });

    var toggles = document.querySelectorAll('[data-theme-toggle]');
    toggles.forEach(function (btn) {
      var isLight = theme === 'light';
      btn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
      btn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
      var label = btn.querySelector('[data-theme-label]');
      if (label) {
        label.textContent = isLight ? 'Dark' : 'Light';
      }
    });
  }

  function applyTheme(theme) {
    var normalized = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', normalized);
    syncThemeIcons(normalized);
    return normalized;
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    var next = current === 'light' ? 'dark' : 'light';
    saveTheme(next);
    return applyTheme(next);
  }

  function initTheme() {
    var active = applyTheme(resolveTheme());

    var toggles = document.querySelectorAll('[data-theme-toggle]');
    toggles.forEach(function (btn) {
      btn.addEventListener('click', toggleTheme);
    });

    if (!getUrlThemeOverride() && !getSavedTheme() && global.matchMedia) {
      var mq = global.matchMedia('(prefers-color-scheme: light)');
      var onChange = function (e) {
        if (!getSavedTheme()) {
          applyTheme(e.matches ? 'light' : 'dark');
        }
      };
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', onChange);
      } else if (typeof mq.addListener === 'function') {
        mq.addListener(onChange);
      }
    }

    return active;
  }

  global.MarenTheme = {
    resolveTheme: resolveTheme,
    applyTheme: applyTheme,
    toggleTheme: toggleTheme,
    syncThemeIcons: syncThemeIcons,
    initTheme: initTheme
  };
})(window);
