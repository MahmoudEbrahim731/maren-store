/**
 * shop.js — Dynamic 8-category catalog view powered by /api/products (fetch()),
 * Plain/Graphic style filters, size/color/price/sort/wishlist filtering, and per-card swatches.
 */
(function (global) {
  'use strict';

  function init() {
    var root = document.getElementById('shop-product-grid');
    if (!root || !global.MarenApi || !global.MarenStore) return;

    var categories = global.MarenStore.getCategories();
    var searchEl = document.getElementById('shop-search');
    var sortEl = document.getElementById('shop-sort');
    var priceEl = document.getElementById('shop-price');
    var priceOut = document.getElementById('shop-price-out');
    var wishOnlyEl = document.getElementById('shop-wishlist-only');
    var countEl = document.getElementById('shop-results-count');
    var resetBtn = document.getElementById('shop-reset-btn');
    var catBtns = Array.prototype.slice.call(document.querySelectorAll('[data-filter-cat]'));
    var styleBtns = Array.prototype.slice.call(document.querySelectorAll('[data-filter-style]'));
    var sizeBtns = Array.prototype.slice.call(document.querySelectorAll('[data-filter-size]'));
    var colorBtns = Array.prototype.slice.call(document.querySelectorAll('[data-filter-color]'));

    var state = {
      query: '',
      category: 'All',
      styleType: 'All',
      size: 'All',
      color: 'All',
      maxPrice: 250,
      sort: 'featured',
      wishlistOnly: false
    };

    var latestProducts = [];
    var fetchSeq = 0;
    var searchTimer = null;

    try {
      var params = new URLSearchParams(global.location.search);
      if (params.get('category')) state.category = params.get('category');
      if (params.get('style')) state.styleType = params.get('style');
      if (params.get('q')) state.query = params.get('q');
      if (params.get('size')) state.size = params.get('size');
    } catch (err) {}

    if (searchEl) searchEl.value = state.query;

    function getVariants(p) {
      var list = p.colors || p.colorVariants || p.variants || [];
      if (list.length) return list;
      var fallbackImg = (Array.isArray(p.images) && p.images[0]) || 'assets/images/hero-banner.jpg';
      return [{ name: 'Obsidian', hex: '#1C1E22', image: fallbackImg }];
    }

    function syncControls() {
      catBtns.forEach(function (b) {
        var active = b.getAttribute('data-filter-cat') === state.category;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      styleBtns.forEach(function (b) {
        var active = b.getAttribute('data-filter-style') === state.styleType;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      sizeBtns.forEach(function (b) {
        var active = b.getAttribute('data-filter-size') === state.size;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      colorBtns.forEach(function (b) {
        var active = b.getAttribute('data-filter-color') === state.color;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (priceEl) priceEl.value = String(state.maxPrice);
      if (priceOut) priceOut.textContent = global.MarenStore.formatMoney(state.maxPrice);
      if (sortEl) sortEl.value = state.sort;
      if (wishOnlyEl) wishOnlyEl.checked = state.wishlistOnly;
    }

    function createCard(p, wishlist) {
      var pid = p._id;
      var variants = getVariants(p);
      var isSaved = wishlist.indexOf(pid) !== -1;
      var initialColor = variants[0];
      if (state.color !== 'All') {
        var matched = variants.find(function (c) { return c.name === state.color; });
        if (matched) initialColor = matched;
      }

      var card = document.createElement('article');
      card.className = 'product-card';
      card.setAttribute('data-selected-color', initialColor.name);

      var swatchHtml = variants.map(function (c) {
        var isAct = c.name === initialColor.name;
        return (
          '<button type="button" class="card-swatch' + (isAct ? ' is-active' : '') + '"' +
            ' style="background-color:' + c.hex + ';"' +
            ' data-card-swatch-img="' + c.image + '"' +
            ' data-card-swatch-color="' + c.name + '"' +
            ' title="' + c.name + '"' +
            ' aria-label="Preview ' + p.name + ' in ' + c.name + '"' +
            ' aria-pressed="' + (isAct ? 'true' : 'false') + '"></button>'
        );
      }).join('');

      var sizesText = Array.isArray(p.sizes) ? p.sizes.join(' · ') : '';

      card.innerHTML =
        '<div class="product-card__media">' +
          '<a href="product.html?id=' + encodeURIComponent(pid) + '">' +
            '<img class="product-card__img" src="' + initialColor.image + '" alt="' + p.name + ' — ' + initialColor.name + '" width="600" height="750">' +
          '</a>' +
          '<span class="product-card__badge">' + (p.badge || p.styleType) + '</span>' +
          '<button type="button" class="product-card__wish' + (isSaved ? ' is-saved' : '') + '" data-wish-id="' + pid + '" aria-label="Save ' + p.name + ' to wishlist" aria-pressed="' + (isSaved ? 'true' : 'false') + '">&#9829;</button>' +
        '</div>' +
        '<div class="product-card__body">' +
          '<div class="product-card__meta"><span>' + p.category + '</span><span class="tabular-nums">' + sizesText + '</span></div>' +
          '<h3 class="product-card__title"><a href="product.html?id=' + encodeURIComponent(pid) + '">' + p.name + '</a></h3>' +
          '<p class="product-card__fabric">' + (p.fabric || '') + '</p>' +
          '<div class="product-card__swatches" role="group" aria-label="Colorways for ' + p.name + '">' + swatchHtml + '</div>' +
          '<div class="product-card__footer">' +
            '<span class="product-card__price tabular-nums">' + global.MarenStore.formatMoney(p.price) + '</span>' +
            '<button type="button" class="btn-outline-sm" data-quick-add="' + pid + '">Quick Add</button>' +
          '</div>' +
        '</div>';

      return card;
    }

    function drawProducts(items) {
      var wishlist = global.MarenStore.getWishlist();
      var filtered = items.slice();

      if (state.wishlistOnly) {
        filtered = filtered.filter(function (p) { return wishlist.indexOf(p._id) !== -1; });
      }
      if (state.sort === 'name-asc') {
        filtered.sort(function (a, b) { return a.name.localeCompare(b.name); });
      }

      if (countEl) {
        countEl.textContent = filtered.length + (filtered.length === 1 ? ' piece shown' : ' pieces shown');
      }

      root.innerHTML = '';

      if (!filtered.length) {
        var empty = document.createElement('div');
        empty.className = 'empty-state';
        empty.innerHTML =
          '<p style="font-size:18px;font-weight:700;margin:0 0 8px;">No garments match those filters</p>' +
          '<p style="color:var(--text-muted);margin:0 0 20px;">Try widening your price cap, switching style finish, or clearing the search query.</p>' +
          '<button type="button" class="btn-primary" id="empty-reset-trigger">Reset All Filters</button>';
        root.appendChild(empty);
        var er = document.getElementById('empty-reset-trigger');
        if (er) er.addEventListener('click', resetAll);
        return;
      }

      var activeCats = state.category === 'All' ? categories : [state.category];
      activeCats.forEach(function (catName) {
        var sectionItems = filtered.filter(function (p) { return p.category === catName; });
        if (!sectionItems.length) return;

        var sec = document.createElement('section');
        sec.className = 'shop-section';
        sec.setAttribute('aria-label', catName + ' Collection');

        var plainCt = sectionItems.filter(function (x) { return x.styleType === 'plain'; }).length;
        var printCt = sectionItems.filter(function (x) { return x.styleType === 'printed'; }).length;

        var header = document.createElement('div');
        header.className = 'shop-section__header';
        header.innerHTML =
          '<h2 class="shop-section__title">' + catName + '</h2>' +
          '<span class="shop-section__meta tabular-nums">' +
            sectionItems.length + (sectionItems.length === 1 ? ' piece' : ' pieces') +
            ' (' + plainCt + ' Plain · ' + printCt + ' Graphic Print)' +
          '</span>';

        var gridEl = document.createElement('div');
        gridEl.className = 'shop-section__grid';
        sectionItems.forEach(function (p) {
          gridEl.appendChild(createCard(p, wishlist));
        });

        sec.appendChild(header);
        sec.appendChild(gridEl);
        root.appendChild(sec);
      });
    }

    async function fetchAndRender() {
      var seq = ++fetchSeq;
      if (countEl) countEl.textContent = 'Loading…';
      if (!latestProducts.length) {
        root.innerHTML = '<div class="empty-state"><p style="color:var(--text-muted);margin:0;">Loading MAREN collection from database…</p></div>';
      }

      try {
        var apiSort = state.sort === 'name-asc' ? 'featured' : state.sort;
        var items = await global.MarenApi.getProducts({
          category: state.category,
          style: state.styleType,
          q: state.query,
          size: state.size,
          color: state.color,
          maxPrice: state.maxPrice,
          sort: apiSort
        });
        if (seq !== fetchSeq) return;
        latestProducts = items;
        drawProducts(latestProducts);
      } catch (err) {
        if (seq !== fetchSeq) return;
        if (countEl) countEl.textContent = '0 pieces shown';
        root.innerHTML =
          '<div class="empty-state">' +
            '<p style="font-size:18px;font-weight:700;margin:0 0 8px;">Could not load products</p>' +
            '<p style="color:var(--text-muted);margin:0 0 20px;">' + err.message + '</p>' +
            '<button type="button" class="btn-primary" id="shop-retry-btn">Retry</button>' +
          '</div>';
        var retry = document.getElementById('shop-retry-btn');
        if (retry) retry.addEventListener('click', fetchAndRender);
      }
    }

    function resetAll() {
      state.query = '';
      state.category = 'All';
      state.styleType = 'All';
      state.size = 'All';
      state.color = 'All';
      state.maxPrice = 250;
      state.sort = 'featured';
      state.wishlistOnly = false;
      if (searchEl) searchEl.value = '';
      syncControls();
      fetchAndRender();
    }

    if (searchEl) {
      searchEl.addEventListener('input', function () {
        state.query = searchEl.value;
        clearTimeout(searchTimer);
        searchTimer = setTimeout(fetchAndRender, 180);
      });
    }
    if (sortEl) {
      sortEl.addEventListener('change', function () {
        state.sort = sortEl.value;
        fetchAndRender();
      });
    }
    if (priceEl) {
      priceEl.addEventListener('input', function () {
        state.maxPrice = Number(priceEl.value);
        if (priceOut) priceOut.textContent = global.MarenStore.formatMoney(state.maxPrice);
        fetchAndRender();
      });
    }
    if (wishOnlyEl) {
      wishOnlyEl.addEventListener('change', function () {
        state.wishlistOnly = wishOnlyEl.checked;
        drawProducts(latestProducts);
      });
    }
    catBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        state.category = b.getAttribute('data-filter-cat');
        syncControls();
        fetchAndRender();
      });
    });
    styleBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        state.styleType = b.getAttribute('data-filter-style');
        syncControls();
        fetchAndRender();
      });
    });
    sizeBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        state.size = b.getAttribute('data-filter-size');
        syncControls();
        fetchAndRender();
      });
    });
    colorBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        state.color = b.getAttribute('data-filter-color');
        syncControls();
        fetchAndRender();
      });
    });
    if (resetBtn) {
      resetBtn.addEventListener('click', resetAll);
    }

    root.addEventListener('click', function (event) {
      var swatchBtn = event.target.closest('[data-card-swatch-img]');
      if (swatchBtn) {
        var card = swatchBtn.closest('.product-card');
        if (card) {
          var img = card.querySelector('.product-card__img');
          var newSrc = swatchBtn.getAttribute('data-card-swatch-img');
          var newColor = swatchBtn.getAttribute('data-card-swatch-color');
          if (img && newSrc) {
            img.src = newSrc;
            var titleLink = card.querySelector('.product-card__title a');
            img.alt = (titleLink ? titleLink.textContent : 'Garment') + ' — ' + newColor;
          }
          card.setAttribute('data-selected-color', newColor);
          card.querySelectorAll('.card-swatch').forEach(function (el) {
            el.classList.remove('is-active');
            el.setAttribute('aria-pressed', 'false');
          });
          swatchBtn.classList.add('is-active');
          swatchBtn.setAttribute('aria-pressed', 'true');
        }
        return;
      }

      var wishBtn = event.target.closest('[data-wish-id]');
      if (wishBtn) {
        var pid = wishBtn.getAttribute('data-wish-id');
        var saved = global.MarenStore.toggleWishlist(pid);
        wishBtn.classList.toggle('is-saved', saved);
        wishBtn.setAttribute('aria-pressed', saved ? 'true' : 'false');
        global.MarenStore.notify(saved ? 'Saved to your wishlist.' : 'Removed from wishlist.');
        if (state.wishlistOnly) drawProducts(latestProducts);
        return;
      }

      var addBtn = event.target.closest('[data-quick-add]');
      if (addBtn) {
        var id = addBtn.getAttribute('data-quick-add');
        var prod = latestProducts.find(function (item) { return item._id === id; });
        var cardEl = addBtn.closest('.product-card');
        if (prod) {
          var variants = getVariants(prod);
          var defaultSize = state.size !== 'All' && prod.sizes.indexOf(state.size) !== -1
            ? state.size
            : (prod.sizes.indexOf('42') !== -1 ? '42' : (prod.sizes.indexOf('L') !== -1 ? 'L' : prod.sizes[0]));
          var chosenColor = (cardEl && cardEl.getAttribute('data-selected-color')) || variants[0].name;
          global.MarenStore.addToCart(prod._id, defaultSize, chosenColor, 1);
          global.MarenStore.notify('Added ' + prod.name + ' (' + chosenColor + ', ' + defaultSize + ') to bag.');
        }
      }
    });

    syncControls();
    fetchAndRender();
  }

  global.MarenShop = { init: init };
})(window);
