/**
 * store.js — Persistent localStorage state for MAREN Cart, Wishlist, Session, Orders,
 * live [data-cart-count] badge updates across all 8 pages, and accessible toast feedback.
 */
(function (global) {
  'use strict';

  var KEYS = {
    CART: 'maren_cart',
    WISHLIST: 'maren_wishlist',
    USER: 'maren_user',
    ORDERS: 'maren_orders',
    PROMO: 'maren_promo'
  };

  var PROMOS = {
    WEB: 0.20,
    PROJECT: 0.25,
    WEB50: 0.10,
    FIT15: 0.15,
    MAREN10: 0.10
  };

  var CATEGORIES = [
    'Sweatshirts',
    'Jackets',
    'Sneakers',
    'Sportswear',
    'Jeans',
    'Sweatpants',
    'T-Shirts',
    'Caps'
  ];

  function isValidObjectId(id) {
    return /^[a-f\d]{24}$/i.test(String(id || ''));
  }

  function getPromos() {
    return Object.assign({}, PROMOS);
  }

  function getCategories() {
    return CATEGORIES.slice();
  }

  function readJson(key, fallback) {
    try {
      var raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      /* Ignore storage quota errors */
    }
  }

  function formatMoney(amount) {
    try {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
      }).format(amount);
    } catch (err) {
      return '$' + Math.round(amount);
    }
  }

  function getCart() {
    var list = readJson(KEYS.CART, []);
    if (!Array.isArray(list)) return [];
    var clean = list.filter(function (item) {
      return item && isValidObjectId(item.id);
    });
    if (clean.length !== list.length) {
      writeJson(KEYS.CART, clean);
    }
    return clean;
  }

  function saveCart(items) {
    writeJson(KEYS.CART, items);
    syncCartBadges();
    return items;
  }

  function getCartCount() {
    return getCart().reduce(function (sum, item) {
      return sum + (Number(item.qty) || 0);
    }, 0);
  }

  function syncCartBadges() {
    var count = getCartCount();
    var els = document.querySelectorAll('[data-cart-count]');
    els.forEach(function (el) {
      el.textContent = String(count);
    });
  }

  function addToCart(productId, size, color, qty) {
    var cart = getCart();
    var cleanQty = Math.max(1, Math.min(10, Number(qty) || 1));
    var chosenSize = size || 'L';
    var chosenColor = color || 'Obsidian';

    var existing = cart.find(function (item) {
      return item.id === productId && item.size === chosenSize && item.color === chosenColor;
    });

    if (existing) {
      existing.qty = Math.min(10, existing.qty + cleanQty);
    } else {
      cart.push({
        id: productId,
        size: chosenSize,
        color: chosenColor,
        qty: cleanQty
      });
    }

    saveCart(cart);
    return cart;
  }

  function updateCartItem(index, updates) {
    var cart = getCart();
    if (!cart[index]) return cart;
    if (typeof updates.qty === 'number') {
      if (updates.qty <= 0) {
        cart.splice(index, 1);
      } else {
        cart[index].qty = Math.min(10, updates.qty);
      }
    }
    if (updates.size && cart[index]) {
      cart[index].size = updates.size;
    }
    return saveCart(cart);
  }

  function removeCartItem(index) {
    var cart = getCart();
    cart.splice(index, 1);
    return saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
    try {
      global.localStorage.removeItem(KEYS.PROMO);
    } catch (err) {}
  }

  function getWishlist() {
    var list = readJson(KEYS.WISHLIST, []);
    if (!Array.isArray(list)) return [];
    var clean = list.filter(isValidObjectId);
    if (clean.length !== list.length) {
      writeJson(KEYS.WISHLIST, clean);
    }
    return clean;
  }

  function toggleWishlist(productId) {
    var list = getWishlist();
    var idx = list.indexOf(productId);
    var saved;
    if (idx >= 0) {
      list.splice(idx, 1);
      saved = false;
    } else {
      list.push(productId);
      saved = true;
    }
    writeJson(KEYS.WISHLIST, list);
    return saved;
  }

  function getPromoCode() {
    try {
      return global.localStorage.getItem(KEYS.PROMO) || '';
    } catch (err) {
      return '';
    }
  }

  function setPromoCode(code) {
    try {
      if (code) global.localStorage.setItem(KEYS.PROMO, code);
      else global.localStorage.removeItem(KEYS.PROMO);
    } catch (err) {}
  }

  function getUser() {
    return readJson(KEYS.USER, null);
  }

  function setUser(user) {
    writeJson(KEYS.USER, user);
    syncAccountLinks();
  }

  function logoutUser() {
    try {
      global.localStorage.removeItem(KEYS.USER);
    } catch (err) {}
    syncAccountLinks();
  }

  function syncAccountLinks() {
    var user = getUser();
    var els = document.querySelectorAll('[data-account-label]');
    els.forEach(function (el) {
      el.textContent = user && user.name ? user.name.split(' ')[0] : 'Account';
    });
  }

  function getOrders() {
    var list = readJson(KEYS.ORDERS, []);
    return Array.isArray(list) ? list : [];
  }

  function saveOrder(order) {
    var orders = getOrders();
    orders.unshift(order);
    writeJson(KEYS.ORDERS, orders);
    return order;
  }

  function notify(message, isError) {
    var region = document.getElementById('maren-toast-region');
    if (!region) {
      region = document.createElement('div');
      region.id = 'maren-toast-region';
      region.className = 'toast-region';
      region.setAttribute('aria-live', 'polite');
      region.setAttribute('aria-atomic', 'true');
      document.body.appendChild(region);
    }
    var toast = document.createElement('div');
    toast.className = 'toast-item' + (isError ? ' toast-item--error' : '');
    toast.textContent = message;
    region.appendChild(toast);

    setTimeout(function () {
      toast.classList.add('is-leaving');
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 250);
    }, 2800);
  }

  global.MarenStore = {
    formatMoney: formatMoney,
    isValidObjectId: isValidObjectId,
    getPromos: getPromos,
    getCategories: getCategories,
    getCart: getCart,
    getCartCount: getCartCount,
    syncCartBadges: syncCartBadges,
    addToCart: addToCart,
    updateCartItem: updateCartItem,
    removeCartItem: removeCartItem,
    clearCart: clearCart,
    getWishlist: getWishlist,
    toggleWishlist: toggleWishlist,
    getPromoCode: getPromoCode,
    setPromoCode: setPromoCode,
    getUser: getUser,
    setUser: setUser,
    logoutUser: logoutUser,
    syncAccountLinks: syncAccountLinks,
    getOrders: getOrders,
    saveOrder: saveOrder,
    notify: notify
  };
})(window);
