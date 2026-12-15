/**
 * cart.js — Shopping Bag (cart.html) & MongoDB Checkout (checkout.html via POST /api/orders).
 */
(function (global) {
  'use strict';

  function computeTotals(cart, products, promoCode, shippingChoice) {
    var subtotal = 0;
    var enriched = [];

    cart.forEach(function (entry, idx) {
      var prod = products.find(function (p) { return p._id === entry.id; });
      if (!prod) return;
      var lineTotal = prod.price * entry.qty;
      subtotal += lineTotal;
      enriched.push({
        index: idx,
        entry: entry,
        product: prod,
        lineTotal: lineTotal
      });
    });

    var promos = global.MarenStore.getPromos();
    var rate = promoCode && promos[promoCode.toUpperCase()] ? promos[promoCode.toUpperCase()] : 0;
    var discount = Math.round(subtotal * rate);
    var afterDiscount = Math.max(0, subtotal - discount);

    var shipping = 0;
    if (enriched.length > 0) {
      if (shippingChoice === 'express') {
        shipping = 25;
      } else {
        shipping = afterDiscount >= 200 ? 0 : 15;
      }
    }

    return {
      items: enriched,
      subtotal: subtotal,
      promoRate: rate,
      discount: discount,
      shipping: shipping,
      total: afterDiscount + shipping
    };
  }

  async function renderCartPage() {
    var listEl = document.getElementById('cart-items-list');
    if (!listEl || !global.MarenApi || !global.MarenStore) return;

    var promoInput = document.getElementById('promo-code-input');
    var promoBtn = document.getElementById('promo-apply-btn');
    var promoMsg = document.getElementById('promo-status-msg');
    var subEl = document.getElementById('summary-subtotal');
    var discRow = document.getElementById('summary-discount-row');
    var discEl = document.getElementById('summary-discount');
    var shipEl = document.getElementById('summary-shipping');
    var totalEl = document.getElementById('summary-total');
    var checkoutBtn = document.getElementById('proceed-checkout-btn');

    var activePromo = global.MarenStore.getPromoCode();
    if (promoInput && activePromo) promoInput.value = activePromo;

    listEl.innerHTML = '<div class="empty-state"><p style="color:var(--text-muted);margin:0;">Loading shopping bag…</p></div>';

    var products = [];
    try {
      products = await global.MarenApi.getProducts({});
    } catch (err) {
      listEl.innerHTML =
        '<div class="empty-state">' +
          '<h2 style="font-family:var(--font-display);font-size:24px;margin:0 0 8px;">Unable to load bag items</h2>' +
          '<p style="color:var(--text-muted);margin:0 0 18px;">' + err.message + '</p>' +
          '<a href="shop.html" class="btn-primary">Browse Catalog</a>' +
        '</div>';
      return;
    }

    function draw() {
      var cart = global.MarenStore.getCart();
      var calc = computeTotals(cart, products, activePromo, 'standard');

      listEl.innerHTML = '';

      if (!calc.items.length) {
        listEl.innerHTML =
          '<div class="empty-state">' +
            '<h2 style="font-family:var(--font-display);font-size:26px;margin:0 0 10px;">Your Shopping Bag is Empty</h2>' +
            '<p style="color:var(--text-muted);margin:0 0 22px;">Explore men\'s Streetwear, Sportswear, and Casual essentials to build your rotation.</p>' +
            '<a href="shop.html" class="btn-primary">Browse Men\'s Catalog</a>' +
          '</div>';
      } else {
        calc.items.forEach(function (row) {
          var p = row.product;
          var e = row.entry;
          var itemEl = document.createElement('article');
          itemEl.className = 'cart-item';

          var variants = p.colors || p.colorVariants || p.variants || [];
          var colorMatch = variants.find(function (c) { return c.name === e.color; });
          var itemImg = (colorMatch && colorMatch.image) ? colorMatch.image : (p.images[0] || 'assets/images/hero-banner.jpg');

          var sizeOpts = p.sizes.map(function (sz) {
            return '<option value="' + sz + '"' + (sz === e.size ? ' selected' : '') + '>' + sz + '</option>';
          }).join('');

          itemEl.innerHTML =
            '<a href="product.html?id=' + encodeURIComponent(p._id) + '">' +
              '<img class="cart-item__img" src="' + itemImg + '" alt="' + p.name + ' — ' + e.color + '" width="96" height="120">' +
            '</a>' +
            '<div style="display:flex;flex-direction:column;gap:8px;min-width:0;">' +
              '<span style="font-size:12px;color:var(--accent-gold);font-weight:600;">' + p.category + '</span>' +
              '<h2 style="font-family:var(--font-display);font-size:20px;margin:0;"><a href="product.html?id=' + encodeURIComponent(p._id) + '">' + p.name + '</a></h2>' +
              '<div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;font-size:13px;color:var(--text-muted);">' +
                '<span>Color: <strong style="color:var(--text-strong);">' + e.color + '</strong></span>' +
                '<div style="display:inline-flex;align-items:center;gap:6px;">' +
                  '<label for="cart-size-' + row.index + '">Size:</label>' +
                  '<select id="cart-size-' + row.index + '" class="form-select" data-cart-size="' + row.index + '" style="width:auto;min-height:34px;padding:4px 10px;" aria-label="Change size for ' + p.name + '">' + sizeOpts + '</select>' +
                '</div>' +
              '</div>' +
              '<div style="display:flex;align-items:center;gap:16px;margin-top:4px;">' +
                '<div class="qty-stepper" style="height:36px;">' +
                  '<button type="button" data-cart-dec="' + row.index + '" aria-label="Decrease quantity for ' + p.name + '">&minus;</button>' +
                  '<span class="tabular-nums">' + e.qty + '</span>' +
                  '<button type="button" data-cart-inc="' + row.index + '" aria-label="Increase quantity for ' + p.name + '">+</button>' +
                '</div>' +
                '<button type="button" data-cart-remove="' + row.index + '" style="font-size:13px;color:var(--text-muted);text-decoration:underline;">Remove</button>' +
              '</div>' +
            '</div>' +
            '<div class="tabular-nums" style="font-size:18px;font-weight:700;text-align:right;">' + global.MarenStore.formatMoney(row.lineTotal) + '</div>';

          listEl.appendChild(itemEl);
        });
      }

      if (subEl) subEl.textContent = global.MarenStore.formatMoney(calc.subtotal);
      if (discRow && discEl) {
        if (calc.discount > 0) {
          discRow.style.display = 'flex';
          discEl.textContent = '-' + global.MarenStore.formatMoney(calc.discount);
        } else {
          discRow.style.display = 'none';
        }
      }
      if (shipEl) {
        shipEl.textContent = calc.items.length === 0 ? '$0' : (calc.shipping === 0 ? 'Free' : global.MarenStore.formatMoney(calc.shipping));
      }
      if (totalEl) totalEl.textContent = global.MarenStore.formatMoney(calc.total);
      if (checkoutBtn) {
        if (calc.items.length === 0) {
          checkoutBtn.setAttribute('aria-disabled', 'true');
          checkoutBtn.style.opacity = '0.5';
          checkoutBtn.style.pointerEvents = 'none';
        } else {
          checkoutBtn.removeAttribute('aria-disabled');
          checkoutBtn.style.opacity = '1';
          checkoutBtn.style.pointerEvents = 'auto';
        }
      }
    }

    listEl.addEventListener('click', function (event) {
      var cart = global.MarenStore.getCart();
      var dec = event.target.closest('[data-cart-dec]');
      if (dec) {
        var idx = Number(dec.getAttribute('data-cart-dec'));
        if (cart[idx]) global.MarenStore.updateCartItem(idx, { qty: cart[idx].qty - 1 });
        draw();
        return;
      }
      var inc = event.target.closest('[data-cart-inc]');
      if (inc) {
        var idxInc = Number(inc.getAttribute('data-cart-inc'));
        if (cart[idxInc]) global.MarenStore.updateCartItem(idxInc, { qty: cart[idxInc].qty + 1 });
        draw();
        return;
      }
      var rem = event.target.closest('[data-cart-remove]');
      if (rem) {
        var idxRem = Number(rem.getAttribute('data-cart-remove'));
        global.MarenStore.removeCartItem(idxRem);
        global.MarenStore.notify('Removed item from bag.');
        draw();
      }
    });

    listEl.addEventListener('change', function (event) {
      var sel = event.target.closest('[data-cart-size]');
      if (sel) {
        var idx = Number(sel.getAttribute('data-cart-size'));
        global.MarenStore.updateCartItem(idx, { size: sel.value });
        global.MarenStore.notify('Updated size to ' + sel.value + '.');
      }
    });

    if (promoBtn && promoInput) {
      promoBtn.addEventListener('click', function () {
        var code = promoInput.value.trim().toUpperCase();
        var promos = global.MarenStore.getPromos();
        if (!code) {
          activePromo = '';
          global.MarenStore.setPromoCode('');
          if (promoMsg) promoMsg.textContent = 'Promo cleared.';
          draw();
          return;
        }
        if (promos[code]) {
          activePromo = code;
          global.MarenStore.setPromoCode(code);
          if (promoMsg) {
            promoMsg.style.color = 'var(--status-success)';
            promoMsg.textContent = 'Applied ' + code + ' (' + Math.round(promos[code] * 100) + '% off).';
          }
          global.MarenStore.notify('Promo code ' + code + ' applied.');
          draw();
        } else {
          if (promoMsg) {
            promoMsg.style.color = 'var(--status-error)';
            promoMsg.textContent = 'Code not recognized. Try WEB, PROJECT, or WEB50.';
          }
        }
      });
    }

    draw();
  }

  async function renderCheckoutPage() {
    var form = document.getElementById('checkout-form');
    if (!form || !global.MarenApi || !global.MarenStore) return;

    var itemsWrap = document.getElementById('checkout-summary-items');
    var subEl = document.getElementById('checkout-subtotal');
    var discEl = document.getElementById('checkout-discount');
    var shipEl = document.getElementById('checkout-shipping');
    var totalEl = document.getElementById('checkout-total');
    var confirmPanel = document.getElementById('order-confirmation');
    var layoutPanel = document.getElementById('checkout-layout');
    var apiErrEl = document.getElementById('checkout-api-error');
    var submitBtn = form.querySelector('button[type="submit"]');
    var shippingRadios = form.querySelectorAll('input[name="shippingMethod"]');

    var user = global.MarenStore.getUser();
    if (user) {
      var nameInput = document.getElementById('co-name');
      var emailInput = document.getElementById('co-email');
      if (nameInput && !nameInput.value && user.name) nameInput.value = user.name;
      if (emailInput && !emailInput.value && user.email) emailInput.value = user.email;
    }

    var products = [];
    try {
      products = await global.MarenApi.getProducts({});
    } catch (err) {
      if (itemsWrap) {
        itemsWrap.innerHTML = '<p style="color:var(--status-error);font-size:13px;margin:0;">' + err.message + '</p>';
      }
      return;
    }

    function getShippingMethod() {
      var checked = form.querySelector('input[name="shippingMethod"]:checked');
      return checked ? checked.value : 'standard';
    }

    function drawSummary() {
      var cart = global.MarenStore.getCart();
      var promo = global.MarenStore.getPromoCode();
      var calc = computeTotals(cart, products, promo, getShippingMethod());

      if (itemsWrap) {
        if (!calc.items.length) {
          itemsWrap.innerHTML = '<p style="color:var(--text-muted);font-size:14px;margin:0;">No items in bag yet. <a href="shop.html" style="color:var(--accent-gold);text-decoration:underline;">Add men\'s pieces</a> first.</p>';
        } else {
          itemsWrap.innerHTML = calc.items.map(function (row) {
            return (
              '<div style="display:flex;justify-content:space-between;gap:12px;font-size:13px;">' +
                '<span>' + row.entry.qty + ' × ' + row.product.name + ' (' + row.entry.size + ')</span>' +
                '<strong class="tabular-nums">' + global.MarenStore.formatMoney(row.lineTotal) + '</strong>' +
              '</div>'
            );
          }).join('');
        }
      }
      if (subEl) subEl.textContent = global.MarenStore.formatMoney(calc.subtotal);
      if (discEl) discEl.textContent = calc.discount > 0 ? '-' + global.MarenStore.formatMoney(calc.discount) : '$0';
      if (shipEl) shipEl.textContent = calc.items.length === 0 ? '$0' : (calc.shipping === 0 ? 'Free' : global.MarenStore.formatMoney(calc.shipping));
      if (totalEl) totalEl.textContent = global.MarenStore.formatMoney(calc.total);
      return calc;
    }

    shippingRadios.forEach(function (r) {
      r.addEventListener('change', drawSummary);
    });

    function setFieldError(id, msg) {
      var input = document.getElementById(id);
      var err = document.getElementById(id + '-error');
      if (input) input.classList.toggle('is-invalid', Boolean(msg));
      if (err) err.textContent = msg || '';
      return Boolean(msg);
    }

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (apiErrEl) {
        apiErrEl.textContent = '';
        apiErrEl.style.display = 'none';
      }

      var calc = drawSummary();
      if (!calc.items.length) {
        global.MarenStore.notify('Your bag is empty. Add an item before placing an order.', true);
        return;
      }

      var fields = [
        { id: 'co-name', check: function (v) { return v.trim().length >= 2 ? '' : 'Enter your full name.'; } },
        { id: 'co-email', check: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email address.'; } },
        { id: 'co-phone', check: function (v) { return v.replace(/\D/g, '').length >= 7 ? '' : 'Enter a valid phone number.'; } },
        { id: 'co-address', check: function (v) { return v.trim().length >= 5 ? '' : 'Enter a street shipping address.'; } },
        { id: 'co-city', check: function (v) { return v.trim().length >= 2 ? '' : 'Enter your city.'; } },
        { id: 'co-postal', check: function (v) { return v.trim().length >= 3 ? '' : 'Enter a postal/ZIP code.'; } },
        { id: 'co-card', check: function (v) { return v.replace(/\D/g, '').length >= 12 ? '' : 'Enter at least 12 card digits (demo only).'; } },
        { id: 'co-exp', check: function (v) { return /^\d{2}\/\d{2}$/.test(v.trim()) ? '' : 'Use MM/YY format.'; } },
        { id: 'co-cvc', check: function (v) { return /^\d{3,4}$/.test(v.trim()) ? '' : 'Enter 3–4 digits.'; } }
      ];

      var firstBad = null;
      fields.forEach(function (f) {
        var el = document.getElementById(f.id);
        var msg = f.check(el ? el.value : '');
        if (setFieldError(f.id, msg) && !firstBad && el) {
          firstBad = el;
        }
      });

      if (firstBad) {
        firstBad.focus();
        return;
      }

      var payload = {
        customerName: document.getElementById('co-name').value.trim(),
        email: document.getElementById('co-email').value.trim(),
        phone: document.getElementById('co-phone').value.trim(),
        address: document.getElementById('co-address').value.trim(),
        city: document.getElementById('co-city').value.trim(),
        postalCode: document.getElementById('co-postal').value.trim(),
        shippingMethod: getShippingMethod(),
        promoCode: global.MarenStore.getPromoCode(),
        items: calc.items.map(function (row) {
          return {
            productId: row.product._id,
            size: row.entry.size,
            color: row.entry.color,
            qty: row.entry.qty
          };
        })
      };

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Placing Order…';
      }

      try {
        var createdOrder = await global.MarenApi.createOrder(payload);

        global.MarenStore.saveOrder({
          id: createdOrder.orderNumber,
          date: new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(createdOrder.createdAt || Date.now())),
          customer: createdOrder.customerName,
          email: createdOrder.email,
          address: createdOrder.address + ', ' + createdOrder.city,
          items: createdOrder.items.map(function (it) {
            return { name: it.name, size: it.size, color: it.color, qty: it.qty, price: it.lineTotal };
          }),
          total: createdOrder.totalAmount
        });
        global.MarenStore.clearCart();

        if (layoutPanel) layoutPanel.style.display = 'none';
        if (confirmPanel) {
          confirmPanel.style.display = 'block';
          var idOut = document.getElementById('conf-order-id');
          var metaOut = document.getElementById('conf-order-meta');
          var itemsOut = document.getElementById('conf-order-items');
          if (idOut) idOut.textContent = createdOrder.orderNumber;
          if (metaOut) {
            metaOut.textContent = 'Confirmation recorded in MongoDB for ' + createdOrder.customerName +
              ' (' + createdOrder.email + ') — Shipping to ' + createdOrder.address + ', ' + createdOrder.city;
          }
          if (itemsOut) {
            itemsOut.innerHTML = createdOrder.items.map(function (it) {
              return '<li style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border-hairline);"><span>' +
                it.qty + ' × ' + it.name + ' (' + it.size + ', ' + it.color + ')</span><strong class="tabular-nums">' +
                global.MarenStore.formatMoney(it.lineTotal) + '</strong></li>';
            }).join('') +
            '<li style="display:flex;justify-content:space-between;padding:12px 0 0;font-size:16px;font-weight:700;"><span>Total Paid</span><span class="tabular-nums">' +
            global.MarenStore.formatMoney(createdOrder.totalAmount) + '</span></li>';
          }
        }

        global.MarenStore.notify('Order ' + createdOrder.orderNumber + ' confirmed.');
      } catch (err) {
        if (apiErrEl) {
          apiErrEl.textContent = err.message;
          apiErrEl.style.display = 'block';
        }
        global.MarenStore.notify(err.message, true);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Place Order';
        }
      }
    });

    drawSummary();
  }

  function init() {
    renderCartPage();
    renderCheckoutPage();
  }

  global.MarenCart = { init: init };
})(window);
