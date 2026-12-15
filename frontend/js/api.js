/**
 * api.js — Shared Fetch API client for MAREN backend (/api/products, /api/orders).
 */
(function (global) {
  'use strict';

  var API_BASE = (global.location.protocol === 'file:' || (global.location.port && global.location.port !== '5000'))
    ? 'http://localhost:5000/api'
    : '/api';

  async function request(path, options) {
    var opts = Object.assign({ headers: {} }, options || {});
    if (opts.body && typeof opts.body !== 'string') {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(opts.body);
    }

    var res;
    try {
      res = await global.fetch(API_BASE + path, opts);
    } catch (networkErr) {
      var connErr = new Error('Unable to reach the MAREN backend at ' + API_BASE + '. Make sure the Node server is running.');
      connErr.status = 0;
      throw connErr;
    }

    var data = null;
    try {
      data = await res.json();
    } catch (parseErr) {
      data = null;
    }

    if (!res.ok) {
      var msg = (data && data.error) ? data.error : ('Request failed with status ' + res.status);
      var apiErr = new Error(msg);
      apiErr.status = res.status;
      apiErr.data = data;
      throw apiErr;
    }

    return data;
  }

  async function getProducts(filters) {
    var params = new URLSearchParams();
    if (filters) {
      if (filters.category && filters.category !== 'All') params.set('category', filters.category);
      if (filters.style && filters.style !== 'All') params.set('style', filters.style);
      if (filters.q && String(filters.q).trim() !== '') params.set('q', String(filters.q).trim());
      if (filters.size && filters.size !== 'All') params.set('size', filters.size);
      if (filters.color && filters.color !== 'All') params.set('color', filters.color);
      if (filters.maxPrice !== undefined && filters.maxPrice !== null) params.set('maxPrice', String(filters.maxPrice));
      if (filters.featured) params.set('featured', 'true');
      if (filters.sort) params.set('sort', filters.sort);
    }
    var qs = params.toString();
    var data = await request('/products' + (qs ? '?' + qs : ''));
    return Array.isArray(data && data.products) ? data.products : [];
  }

  async function getProduct(id) {
    return request('/products/' + encodeURIComponent(id));
  }

  async function createProduct(payload) {
    return request('/products', { method: 'POST', body: payload });
  }

  async function updateProduct(id, payload) {
    return request('/products/' + encodeURIComponent(id), { method: 'PUT', body: payload });
  }

  async function deleteProduct(id) {
    return request('/products/' + encodeURIComponent(id), { method: 'DELETE' });
  }

  async function getOrders(email) {
    var qs = email ? '?email=' + encodeURIComponent(email) : '';
    var data = await request('/orders' + qs);
    return Array.isArray(data && data.orders) ? data.orders : [];
  }

  async function createOrder(payload) {
    return request('/orders', { method: 'POST', body: payload });
  }

  global.MarenApi = {
    API_BASE: API_BASE,
    getProducts: getProducts,
    getProduct: getProduct,
    createProduct: createProduct,
    updateProduct: updateProduct,
    deleteProduct: deleteProduct,
    getOrders: getOrders,
    createOrder: createOrder
  };
})(window);
