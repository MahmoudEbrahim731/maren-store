/**
 * manage.js — Full CRUD product inventory & MongoDB orders viewer (manage.html).
 */
(function (global) {
  'use strict';

  var DEFAULT_SIZES = {
    Sweatshirts: 'S, M, L, XL, XXL',
    Jackets: 'S, M, L, XL, XXL',
    Sneakers: '40, 41, 42, 43, 44, 45',
    Sportswear: 'S, M, L, XL, XXL',
    Jeans: '28, 30, 32, 34, 36',
    Sweatpants: 'S, M, L, XL, XXL',
    'T-Shirts': 'S, M, L, XL, XXL',
    Caps: 'One Size'
  };

  var PLACEHOLDER_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 52 66'%3E%3Crect width='52' height='66' fill='%23323742'/%3E%3Cpath d='M16 42l7-9 5 6 4-5 6 8H16z' fill='%23888'/%3E%3C/svg%3E";

  async function init() {
    var form = document.getElementById('manage-product-form');
    var tbody = document.getElementById('manage-table-body');
    if (!form || !tbody || !global.MarenApi) return;

    var formBody = form.querySelector('.manage-form-card__body');
    var formHeading = document.getElementById('manage-form-heading');
    var submitBtn = document.getElementById('manage-submit-btn');
    var cancelEditBtn = document.getElementById('manage-cancel-btn');
    var formErrEl = document.getElementById('manage-form-error');
    var filterInput = document.getElementById('manage-search');
    var filterCat = document.getElementById('manage-filter-category');
    var countEl = document.getElementById('manage-count');

    var nameEl = document.getElementById('mg-name');
    var skuEl = document.getElementById('mg-sku');
    var catEl = document.getElementById('mg-category');
    var styleEl = document.getElementById('mg-style');
    var priceEl = document.getElementById('mg-price');
    var stockEl = document.getElementById('mg-stock');
    var sizesEl = document.getElementById('mg-sizes');
    var colorNameEl = document.getElementById('mg-color-name');
    var colorPickerEl = document.getElementById('mg-color-picker');
    var colorHexEl = document.getElementById('mg-color-hex');
    var imageEl = document.getElementById('mg-image');
    var previewWrap = document.getElementById('mg-image-preview-wrap');
    var previewImg = document.getElementById('mg-image-preview');
    var previewStatus = document.getElementById('mg-image-preview-status');
    var fabricEl = document.getElementById('mg-fabric');
    var fitEl = document.getElementById('mg-fit');
    var descEl = document.getElementById('mg-description');
    var featuredEl = document.getElementById('mg-featured');

    var tabProductsBtn = document.getElementById('tab-products-btn');
    var tabOrdersBtn = document.getElementById('tab-orders-btn');
    var productsPanel = document.getElementById('manage-products-panel');
    var ordersPanel = document.getElementById('manage-orders-panel');
    var ordersBody = document.getElementById('manage-orders-body');
    var ordersCountEl = document.getElementById('manage-orders-count');
    var ordersRefreshBtn = document.getElementById('manage-orders-refresh');

    var delModal = document.getElementById('delete-confirm-modal');
    var delNameEl = document.getElementById('delete-confirm-name');
    var delConfirmBtn = document.getElementById('delete-confirm-btn');
    var delCancelBtn = document.getElementById('delete-cancel-btn');

    var allProducts = [];
    var editingId = null;
    var pendingDeleteProduct = null;

    function showError(msg) {
      if (!formErrEl) return;
      formErrEl.textContent = msg || '';
      formErrEl.style.display = msg ? 'block' : 'none';
    }

    function syncPickerFromHex(val) {
      if (colorPickerEl && /^#[0-9a-f]{6}$/i.test(String(val || '').trim())) {
        colorPickerEl.value = String(val).trim();
      }
    }

    function updateImagePreview() {
      if (!previewImg || !previewWrap || !previewStatus) return;
      var src = imageEl ? imageEl.value.trim() : '';
      if (!src) {
        previewWrap.classList.add('is-empty');
        previewImg.src = PLACEHOLDER_SVG;
        previewStatus.textContent = 'Enter a local asset path or image URL';
        return;
      }
      previewWrap.classList.remove('is-empty');
      previewStatus.textContent = 'Loading preview…';
      previewImg.onload = function () {
        previewWrap.classList.remove('is-empty');
        previewStatus.textContent = 'Preview ready';
      };
      previewImg.onerror = function () {
        previewWrap.classList.add('is-empty');
        previewImg.src = PLACEHOLDER_SVG;
        previewStatus.textContent = 'Image path not found — check URL/path';
      };
      previewImg.src = src;
    }

    function resetForm() {
      editingId = null;
      form.reset();
      if (catEl) catEl.value = 'Sweatshirts';
      if (styleEl) styleEl.value = 'plain';
      if (stockEl) stockEl.value = '25';
      if (sizesEl) sizesEl.value = DEFAULT_SIZES.Sweatshirts;
      if (colorNameEl) colorNameEl.value = 'Obsidian';
      if (colorHexEl) colorHexEl.value = '#1C1E22';
      syncPickerFromHex('#1C1E22');
      if (imageEl) imageEl.value = 'assets/images/products/sweatshirts/mrn-sw-01-c1.jpg';
      if (fabricEl) fabricEl.value = '450gsm Heavyweight Loopback Cotton';
      if (fitEl) fitEl.value = 'Relaxed drop-shoulder boxy cut';
      if (formHeading) formHeading.textContent = 'Add New Product';
      if (submitBtn) submitBtn.textContent = 'Add Product';
      if (cancelEditBtn) cancelEditBtn.textContent = 'Reset';
      if (formBody) formBody.scrollTop = 0;
      showError('');
      updateImagePreview();
    }

    function populateForEdit(product) {
      editingId = product._id;
      if (nameEl) nameEl.value = product.name || '';
      if (skuEl) skuEl.value = product.sku || '';
      if (catEl) catEl.value = product.category || 'Sweatshirts';
      if (styleEl) styleEl.value = product.styleType || 'plain';
      if (priceEl) priceEl.value = product.price != null ? String(product.price) : '';
      if (stockEl) stockEl.value = product.stock != null ? String(product.stock) : '25';
      if (sizesEl) sizesEl.value = Array.isArray(product.sizes) ? product.sizes.join(', ') : '';
      var firstColor = Array.isArray(product.colors) && product.colors[0] ? product.colors[0] : null;
      var hexVal = firstColor ? firstColor.hex : '#1C1E22';
      if (colorNameEl) colorNameEl.value = firstColor ? firstColor.name : 'Obsidian';
      if (colorHexEl) colorHexEl.value = hexVal;
      syncPickerFromHex(hexVal);
      if (imageEl) imageEl.value = (Array.isArray(product.images) && product.images[0]) || (firstColor && firstColor.image) || '';
      if (fabricEl) fabricEl.value = product.fabric || '';
      if (fitEl) fitEl.value = product.fit || '';
      if (descEl) descEl.value = product.description || '';
      if (featuredEl) featuredEl.checked = Boolean(product.featured);

      if (formHeading) formHeading.textContent = 'Edit Product (' + product.sku + ')';
      if (submitBtn) submitBtn.textContent = 'Save Changes';
      if (cancelEditBtn) cancelEditBtn.textContent = 'Cancel Edit';
      showError('');
      updateImagePreview();
      if (formBody) formBody.scrollTop = 0;
      if (global.innerWidth <= 1024) {
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    function renderTable() {
      var q = filterInput ? filterInput.value.trim().toLowerCase() : '';
      var cat = filterCat ? filterCat.value : 'All';

      var rows = allProducts.filter(function (p) {
        if (cat !== 'All' && p.category !== cat) return false;
        if (q) {
          var hay = ((p.name || '') + ' ' + (p.sku || '') + ' ' + (p.category || '')).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      if (countEl) {
        countEl.textContent = rows.length + (rows.length === 1 ? ' item' : ' items');
      }

      if (!rows.length) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:32px;color:var(--text-muted);">No matching products in MongoDB.</td></tr>';
        return;
      }

      tbody.innerHTML = rows.map(function (p) {
        var thumb = (Array.isArray(p.images) && p.images[0]) || (p.colors && p.colors[0] && p.colors[0].image) || 'assets/images/hero-banner.jpg';
        return (
          '<tr>' +
            '<td><img class="manage-thumb" src="' + thumb + '" alt="' + p.name + '" width="48" height="60"></td>' +
            '<td><span class="tabular-nums" style="font-size:12px;color:var(--accent-gold);font-weight:700;">' + p.sku + '</span></td>' +
            '<td>' +
              '<a href="product.html?id=' + encodeURIComponent(p._id) + '" style="font-weight:600;">' + p.name + '</a>' +
              '<div style="font-size:12px;color:var(--text-muted);">' + p.category + ' · ' + (p.badge || p.styleType) + '</div>' +
            '</td>' +
            '<td class="tabular-nums" style="font-weight:700;">' + global.MarenStore.formatMoney(p.price) + '</td>' +
            '<td class="tabular-nums">' + (p.stock != null ? p.stock : 25) + '</td>' +
            '<td>' +
              '<div class="manage-actions">' +
                '<button type="button" class="btn-outline-sm" data-edit-id="' + p._id + '">Edit</button>' +
                '<button type="button" class="btn-outline-sm manage-btn-danger" data-delete-id="' + p._id + '">Delete</button>' +
              '</div>' +
            '</td>' +
          '</tr>'
        );
      }).join('');
    }

    async function loadProducts() {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:32px;color:var(--text-muted);">Loading live inventory from MongoDB…</td></tr>';
      try {
        allProducts = await global.MarenApi.getProducts({});
        renderTable();
      } catch (err) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:32px;color:var(--status-error);">' + err.message + '</td></tr>';
      }
    }

    async function loadOrders() {
      if (!ordersBody) return;
      ordersBody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:32px;color:var(--text-muted);">Loading orders from MongoDB…</td></tr>';
      try {
        var orders = await global.MarenApi.getOrders();
        if (ordersCountEl) {
          ordersCountEl.textContent = orders.length + (orders.length === 1 ? ' order' : ' orders');
        }
        if (!orders.length) {
          ordersBody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:32px;color:var(--text-muted);">No orders recorded in MongoDB yet. Submit an order on Checkout to see it here.</td></tr>';
          return;
        }
        ordersBody.innerHTML = orders.map(function (o) {
          var itemQty = Array.isArray(o.items)
            ? o.items.reduce(function (sum, it) { return sum + (Number(it.qty) || 1); }, 0)
            : 0;
          var dateStr = o.createdAt
            ? new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(o.createdAt))
            : '—';
          return (
            '<tr>' +
              '<td><strong class="tabular-nums" style="color:var(--accent-gold);">' + o.orderNumber + '</strong></td>' +
              '<td>' + o.customerName + '</td>' +
              '<td style="color:var(--text-muted);">' + o.email + '</td>' +
              '<td class="tabular-nums">' + itemQty + '</td>' +
              '<td class="tabular-nums" style="font-weight:700;">' + global.MarenStore.formatMoney(o.totalAmount) + '</td>' +
              '<td style="font-size:12px;color:var(--text-muted);">' + dateStr + '</td>' +
            '</tr>'
          );
        }).join('');
      } catch (err) {
        ordersBody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:32px;color:var(--status-error);">' + err.message + '</td></tr>';
      }
    }

    function switchTab(tabName) {
      var isProducts = tabName === 'products';
      if (productsPanel) productsPanel.style.display = isProducts ? 'block' : 'none';
      if (ordersPanel) ordersPanel.style.display = isProducts ? 'none' : 'block';
      if (tabProductsBtn) {
        tabProductsBtn.classList.toggle('is-active', isProducts);
        tabProductsBtn.setAttribute('aria-selected', isProducts ? 'true' : 'false');
      }
      if (tabOrdersBtn) {
        tabOrdersBtn.classList.toggle('is-active', !isProducts);
        tabOrdersBtn.setAttribute('aria-selected', !isProducts ? 'true' : 'false');
      }
      if (!isProducts) {
        loadOrders();
      }
    }

    if (tabProductsBtn) {
      tabProductsBtn.addEventListener('click', function () { switchTab('products'); });
    }
    if (tabOrdersBtn) {
      tabOrdersBtn.addEventListener('click', function () { switchTab('orders'); });
    }
    if (ordersRefreshBtn) {
      ordersRefreshBtn.addEventListener('click', loadOrders);
    }

    if (catEl) {
      catEl.addEventListener('change', function () {
        if (!editingId && sizesEl && DEFAULT_SIZES[catEl.value]) {
          sizesEl.value = DEFAULT_SIZES[catEl.value];
        }
      });
    }

    if (colorPickerEl && colorHexEl) {
      colorPickerEl.addEventListener('input', function () {
        colorHexEl.value = colorPickerEl.value.toUpperCase();
      });
      colorHexEl.addEventListener('input', function () {
        syncPickerFromHex(colorHexEl.value);
      });
    }

    if (imageEl) {
      imageEl.addEventListener('input', updateImagePreview);
    }

    if (cancelEditBtn) {
      cancelEditBtn.addEventListener('click', resetForm);
    }
    if (filterInput) {
      filterInput.addEventListener('input', renderTable);
    }
    if (filterCat) {
      filterCat.addEventListener('change', renderTable);
    }

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      showError('');

      var name = nameEl ? nameEl.value.trim() : '';
      var sku = skuEl ? skuEl.value.trim() : '';
      var category = catEl ? catEl.value : '';
      var styleType = styleEl ? styleEl.value : 'plain';
      var price = priceEl ? Number(priceEl.value) : NaN;
      var stock = stockEl ? Number(stockEl.value) : 25;
      var sizes = sizesEl ? sizesEl.value.split(',').map(function (s) { return s.trim(); }).filter(Boolean) : [];
      var colorName = colorNameEl ? colorNameEl.value.trim() || 'Obsidian' : 'Obsidian';
      var colorHex = colorHexEl ? colorHexEl.value.trim() || '#1C1E22' : '#1C1E22';
      var imageUrl = imageEl ? imageEl.value.trim() : '';
      var fabric = fabricEl ? fabricEl.value.trim() : '';
      var fit = fitEl ? fitEl.value.trim() : '';
      var description = descEl ? descEl.value.trim() : '';
      var featured = featuredEl ? featuredEl.checked : false;

      if (!name || !category || Number.isNaN(price) || price < 1 || !description || !imageUrl || !sizes.length) {
        showError('Please fill in Product Name, Category, valid Price ($1+), Sizes, Image Path/URL, and Description.');
        return;
      }

      var payload = {
        name: name,
        category: category,
        styleType: styleType,
        badge: styleType === 'printed' ? 'Graphic Print' : 'Plain / Solid',
        price: price,
        stock: Number.isNaN(stock) ? 25 : stock,
        sizes: sizes,
        images: [imageUrl],
        primaryColorName: colorName,
        primaryColorHex: colorHex,
        fabric: fabric || 'Heavyweight Cotton Blend',
        fit: fit || 'Relaxed modern menswear cut',
        description: description,
        featured: featured
      };
      if (sku) payload.sku = sku;

      if (editingId) {
        payload.colors = [
          {
            name: colorName,
            hex: colorHex,
            image: imageUrl,
            gallery: [{ angle: 'Front View', src: imageUrl }]
          }
        ];
        payload.gallery = [{ angle: 'Front View', src: imageUrl }];
      }

      if (submitBtn) submitBtn.disabled = true;
      try {
        if (editingId) {
          var updated = await global.MarenApi.updateProduct(editingId, payload);
          global.MarenStore.notify('Updated "' + updated.name + '".');
        } else {
          var created = await global.MarenApi.createProduct(payload);
          global.MarenStore.notify('Created "' + created.name + '" (' + created.sku + ').');
        }
        resetForm();
        await loadProducts();
      } catch (err) {
        showError(err.message);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });

    function openDeleteModal(product) {
      pendingDeleteProduct = product;
      if (!delModal) return;
      if (delNameEl) delNameEl.textContent = product.name + ' (' + product.sku + ')';
      delModal.classList.add('is-open');
      if (delConfirmBtn) delConfirmBtn.focus();
    }

    function closeDeleteModal() {
      pendingDeleteProduct = null;
      if (delModal) delModal.classList.remove('is-open');
    }

    if (delCancelBtn) delCancelBtn.addEventListener('click', closeDeleteModal);
    if (delModal) {
      delModal.addEventListener('click', function (e) {
        if (e.target === delModal) closeDeleteModal();
      });
    }
    if (delConfirmBtn) {
      delConfirmBtn.addEventListener('click', async function () {
        if (!pendingDeleteProduct) return;
        var target = pendingDeleteProduct;
        delConfirmBtn.disabled = true;
        try {
          await global.MarenApi.deleteProduct(target._id);
          if (editingId === target._id) resetForm();
          closeDeleteModal();
          global.MarenStore.notify('Deleted "' + target.name + '".');
          await loadProducts();
        } catch (err) {
          closeDeleteModal();
          global.MarenStore.notify(err.message, true);
        } finally {
          delConfirmBtn.disabled = false;
        }
      });
    }

    tbody.addEventListener('click', function (event) {
      var editBtn = event.target.closest('[data-edit-id]');
      if (editBtn) {
        var eid = editBtn.getAttribute('data-edit-id');
        var found = allProducts.find(function (p) { return p._id === eid; });
        if (found) populateForEdit(found);
        return;
      }

      var delBtn = event.target.closest('[data-delete-id]');
      if (delBtn) {
        var did = delBtn.getAttribute('data-delete-id');
        var target = allProducts.find(function (p) { return p._id === did; });
        if (target) openDeleteModal(target);
      }
    });

    resetForm();
    await loadProducts();
  }

  global.MarenManage = { init: init };
})(window);
