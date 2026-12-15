/**
 * product.js — Dynamic single-product page powered by /api/products/:id (fetch()),
 * colorway gallery switching, category-aware sizing, Add to Bag, and Complete the Fit.
 */
(function (global) {
  'use strict';

  function renderNotFound(root, message) {
    var crumbName = document.getElementById('crumb-name');
    var relatedGrid = document.getElementById('complete-fit-grid');
    if (crumbName) crumbName.textContent = 'Not Found';
    if (relatedGrid) relatedGrid.innerHTML = '';
    root.className = '';
    root.innerHTML =
      '<div class="empty-state">' +
        '<p class="section-eyebrow" style="margin:0 0 8px;">Unavailable</p>' +
        '<h1 style="font-family:var(--font-display);font-size:32px;margin:0 0 12px;">Product Not Found</h1>' +
        '<p style="color:var(--text-muted);margin:0 0 22px;">' + (message || 'The requested garment could not be found in the MAREN catalog.') + '</p>' +
        '<a href="shop.html" class="btn-primary">Return to Shop</a>' +
      '</div>';
  }

  async function init() {
    var root = document.getElementById('product-detail-root');
    if (!root || !global.MarenApi || !global.MarenStore) return;

    var id = null;
    try {
      id = new URLSearchParams(global.location.search).get('id');
    } catch (err) {}

    var product = null;
    try {
      if (id) {
        product = await global.MarenApi.getProduct(id);
      } else {
        var featured = await global.MarenApi.getProducts({ featured: true });
        if (!featured.length) featured = await global.MarenApi.getProducts({});
        product = featured[0] || null;
      }
    } catch (err) {
      renderNotFound(root, err.message);
      return;
    }

    if (!product) {
      renderNotFound(root, 'No products are currently seeded in the database.');
      return;
    }

    var fallbackImg = (Array.isArray(product.images) && product.images[0]) || 'assets/images/hero-banner.jpg';
    var variants = (Array.isArray(product.colors) && product.colors.length)
      ? product.colors
      : [{ name: 'Obsidian', hex: '#1C1E22', image: fallbackImg, gallery: product.gallery || [] }];
    var sizes = Array.isArray(product.sizes) && product.sizes.length ? product.sizes : ['L'];

    var selectedSize = sizes.indexOf('42') !== -1
      ? '42'
      : (sizes.indexOf('L') !== -1 ? 'L' : sizes[0]);
    var selectedColor = variants[0].name;
    var qty = 1;

    document.title = product.name + " — MAREN Men's Apparel";

    var crumbCat = document.getElementById('crumb-category');
    var crumbName = document.getElementById('crumb-name');
    if (crumbCat) {
      crumbCat.textContent = product.category;
      crumbCat.href = 'shop.html?category=' + encodeURIComponent(product.category);
    }
    if (crumbName) crumbName.textContent = product.name;

    var mainImg = document.getElementById('prod-main-img');
    var thumbsWrap = document.getElementById('prod-thumbs');

    function setMainImage(src, altText) {
      if (mainImg) {
        mainImg.src = src;
        mainImg.alt = altText || product.name;
      }
      if (thumbsWrap) {
        thumbsWrap.querySelectorAll('.product-thumb-btn').forEach(function (el) {
          el.classList.toggle('is-active', el.getAttribute('data-thumb-src') === src);
        });
      }
    }

    function renderThumbs(views) {
      if (!thumbsWrap || !views || !views.length) return;
      thumbsWrap.innerHTML = '';
      views.forEach(function (view, idx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'product-thumb-btn' + (idx === 0 ? ' is-active' : '');
        btn.setAttribute('data-thumb-src', view.src);
        btn.setAttribute('aria-label', view.label);
        btn.setAttribute('title', view.label);
        btn.innerHTML = '<img src="' + view.src + '" alt="' + product.name + ' ' + view.label + '" width="600" height="750">';
        btn.addEventListener('click', function () {
          setMainImage(view.src, product.name + ' — ' + view.label);
        });
        thumbsWrap.appendChild(btn);
      });
    }

    function getViewsForVariant(variant) {
      var views = [];
      var seen = {};
      if (variant && Array.isArray(variant.gallery) && variant.gallery.length) {
        variant.gallery.forEach(function (g) {
          var src = typeof g === 'string' ? g : g.src;
          var label = typeof g === 'string' ? 'View' : (g.angle || 'View');
          if (src && !seen[src]) {
            seen[src] = true;
            views.push({ src: src, label: label });
          }
        });
      }
      if (!views.length && Array.isArray(product.gallery) && product.gallery.length) {
        product.gallery.forEach(function (g) {
          if (g.src && !seen[g.src]) {
            seen[g.src] = true;
            views.push({ src: g.src, label: g.angle || 'View' });
          }
        });
      }
      if (!views.length && variant && variant.image) {
        views.push({ src: variant.image, label: variant.name });
      }
      if (!views.length) {
        views.push({ src: fallbackImg, label: 'Front View' });
      }
      return views;
    }

    var initialViews = getViewsForVariant(variants[0]);
    if (mainImg && initialViews.length) {
      mainImg.src = initialViews[0].src;
      mainImg.alt = product.name + ' — ' + selectedColor;
    }
    renderThumbs(initialViews);

    var catEl = document.getElementById('prod-category');
    var titleEl = document.getElementById('prod-title');
    var skuEl = document.getElementById('prod-sku');
    var priceEl = document.getElementById('prod-price');
    var descEl = document.getElementById('prod-desc');
    var fabricEl = document.getElementById('prod-fabric');
    var fitEl = document.getElementById('prod-fit');
    var careEl = document.getElementById('prod-care');
    var specsEl = document.getElementById('prod-specs-list');

    if (catEl) catEl.textContent = product.category;
    if (titleEl) titleEl.textContent = product.name;
    if (skuEl) skuEl.textContent = 'SKU: ' + product.sku;
    if (priceEl) priceEl.textContent = global.MarenStore.formatMoney(product.price);
    if (descEl) descEl.textContent = product.description;
    if (fabricEl) fabricEl.textContent = product.fabric;
    if (fitEl) fitEl.textContent = product.fit;
    if (careEl) careEl.textContent = product.care;
    if (specsEl) {
      var specsList = Array.isArray(product.specs) && product.specs.length
        ? product.specs
        : [product.fabric, 'Finish: ' + (product.badge || product.styleType)];
      specsEl.innerHTML = specsList.map(function (s) {
        return '<li>' + s + '</li>';
      }).join('');
    }

    // Color swatches
    var colorNameEl = document.getElementById('prod-color-name');
    var colorsWrap = document.getElementById('prod-colors');
    if (colorNameEl) colorNameEl.textContent = selectedColor;
    if (colorsWrap) {
      colorsWrap.innerHTML = '';
      variants.forEach(function (c, idx) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'swatch-btn' + (idx === 0 ? ' is-active' : '');
        b.style.backgroundColor = c.hex;
        b.setAttribute('aria-label', 'Select color ' + c.name);
        b.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');
        b.addEventListener('click', function () {
          selectedColor = c.name;
          if (colorNameEl) colorNameEl.textContent = selectedColor;
          colorsWrap.querySelectorAll('.swatch-btn').forEach(function (el) {
            el.classList.remove('is-active');
            el.setAttribute('aria-pressed', 'false');
          });
          b.classList.add('is-active');
          b.setAttribute('aria-pressed', 'true');
          var nextViews = getViewsForVariant(c);
          renderThumbs(nextViews);
          if (c.image) {
            setMainImage(c.image, product.name + ' — ' + selectedColor);
          } else if (nextViews.length) {
            setMainImage(nextViews[0].src, product.name + ' — ' + selectedColor);
          }
        });
        colorsWrap.appendChild(b);
      });
    }

    // Size selector
    var sizeLabel = document.getElementById('prod-size-label');
    if (sizeLabel) {
      if (product.category === 'Sneakers') {
        sizeLabel.textContent = 'Select Size (EU 40–45)';
      } else if (product.category === 'Caps') {
        sizeLabel.textContent = 'Select Size (Adjustable)';
      } else if (product.category === 'Jeans') {
        sizeLabel.textContent = 'Select Size (Waist ' + sizes[0] + '–' + sizes[sizes.length - 1] + ')';
      } else {
        sizeLabel.textContent = "Select Size (Men's S–XXL)";
      }
    }
    var sizesWrap = document.getElementById('prod-sizes');
    if (sizesWrap) {
      sizesWrap.innerHTML = '';
      sizes.forEach(function (sz) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'filter-chip' + (sz === selectedSize ? ' is-active' : '');
        b.textContent = sz;
        b.setAttribute('aria-pressed', sz === selectedSize ? 'true' : 'false');
        b.addEventListener('click', function () {
          selectedSize = sz;
          sizesWrap.querySelectorAll('.filter-chip').forEach(function (el) {
            el.classList.remove('is-active');
            el.setAttribute('aria-pressed', 'false');
          });
          b.classList.add('is-active');
          b.setAttribute('aria-pressed', 'true');
        });
        sizesWrap.appendChild(b);
      });
    }

    // Quantity stepper
    var qtyMinus = document.getElementById('qty-minus');
    var qtyPlus = document.getElementById('qty-plus');
    var qtyVal = document.getElementById('qty-val');
    function syncQty() {
      if (qtyVal) qtyVal.textContent = String(qty);
    }
    if (qtyMinus) qtyMinus.addEventListener('click', function () { qty = Math.max(1, qty - 1); syncQty(); });
    if (qtyPlus) qtyPlus.addEventListener('click', function () { qty = Math.min(10, qty + 1); syncQty(); });

    // Add to Cart & Wishlist (MongoDB _id)
    var addBtn = document.getElementById('prod-add-btn');
    var wishBtn = document.getElementById('prod-wish-btn');
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        global.MarenStore.addToCart(product._id, selectedSize, selectedColor, qty);
        global.MarenStore.notify('Added ' + qty + ' × ' + product.name + ' (' + selectedSize + ') to bag.');
      });
    }
    if (wishBtn) {
      var savedInit = global.MarenStore.getWishlist().indexOf(product._id) !== -1;
      wishBtn.textContent = savedInit ? 'Saved in Wishlist' : 'Save to Wishlist';
      wishBtn.setAttribute('aria-pressed', savedInit ? 'true' : 'false');
      wishBtn.addEventListener('click', function () {
        var nowSaved = global.MarenStore.toggleWishlist(product._id);
        wishBtn.textContent = nowSaved ? 'Saved in Wishlist' : 'Save to Wishlist';
        wishBtn.setAttribute('aria-pressed', nowSaved ? 'true' : 'false');
        global.MarenStore.notify(nowSaved ? 'Saved to your wishlist.' : 'Removed from wishlist.');
      });
    }

    // Size Guide Modal
    var openGuide = document.getElementById('open-size-guide');
    var closeGuide = document.getElementById('close-size-guide');
    var modal = document.getElementById('size-guide-modal');
    if (openGuide && modal) {
      openGuide.addEventListener('click', function () {
        modal.classList.add('is-open');
        if (closeGuide) closeGuide.focus();
      });
      if (closeGuide) {
        closeGuide.addEventListener('click', function () {
          modal.classList.remove('is-open');
          openGuide.focus();
        });
      }
      modal.addEventListener('click', function (e) {
        if (e.target === modal) {
          modal.classList.remove('is-open');
          openGuide.focus();
        }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
          modal.classList.remove('is-open');
          openGuide.focus();
        }
      });
    }

    // Complete the Fit (4 complementary items fetched from /api/products)
    var relatedGrid = document.getElementById('complete-fit-grid');
    if (relatedGrid) {
      try {
        var all = await global.MarenApi.getProducts({ featured: true });
        if (all.length < 5) all = await global.MarenApi.getProducts({});
        var others = all.filter(function (p) { return p._id !== product._id; });
        var picks = others.filter(function (p) { return p.category !== product.category; }).slice(0, 4);
        if (picks.length < 4) {
          others.forEach(function (p) {
            if (picks.length < 4 && picks.indexOf(p) === -1) picks.push(p);
          });
        }
        relatedGrid.innerHTML = picks.map(function (p) {
          var cardImg = (Array.isArray(p.images) && p.images[0]) || (p.colors && p.colors[0] && p.colors[0].image) || 'assets/images/hero-banner.jpg';
          return (
            '<article class="product-card">' +
              '<div class="product-card__media">' +
                '<a href="product.html?id=' + encodeURIComponent(p._id) + '">' +
                  '<img class="product-card__img" src="' + cardImg + '" alt="' + p.name + '" width="600" height="750">' +
                '</a>' +
                '<span class="product-card__badge">' + (p.badge || p.styleType) + '</span>' +
              '</div>' +
              '<div class="product-card__body">' +
                '<div class="product-card__meta"><span>' + p.category + '</span></div>' +
                '<h3 class="product-card__title"><a href="product.html?id=' + encodeURIComponent(p._id) + '">' + p.name + '</a></h3>' +
                '<div class="product-card__footer">' +
                  '<span class="product-card__price tabular-nums">' + global.MarenStore.formatMoney(p.price) + '</span>' +
                  '<a href="product.html?id=' + encodeURIComponent(p._id) + '" class="btn-outline-sm">View Piece</a>' +
                '</div>' +
              '</div>' +
            '</article>'
          );
        }).join('');
      } catch (err) {
        relatedGrid.innerHTML = '';
      }
    }
  }

  global.MarenProduct = { init: init };
})(window);
