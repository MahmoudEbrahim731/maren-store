require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const Product = require('./models/Product');
const Order = require('./models/Order');
const { PROMOS } = require('./data');

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/maren_db';

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseListField(val, fallback) {
  if (Array.isArray(val)) {
    return val.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof val === 'string') {
    return val.split(',').map((item) => item.trim()).filter(Boolean);
  }
  return fallback || [];
}

function buildProductPayload(body, isUpdate) {
  const payload = {};

  if (!isUpdate || body.name !== undefined) payload.name = body.name;
  if (!isUpdate || body.category !== undefined) payload.category = body.category;
  if (!isUpdate || body.description !== undefined) payload.description = body.description;
  if (!isUpdate || body.price !== undefined) {
    payload.price = body.price !== undefined && body.price !== '' ? Number(body.price) : undefined;
  }
  if (body.stock !== undefined && body.stock !== '') payload.stock = Number(body.stock);
  if (body.featured !== undefined) payload.featured = Boolean(body.featured);
  if (body.fabric !== undefined) payload.fabric = body.fabric;
  if (body.fit !== undefined) payload.fit = body.fit;
  if (body.care !== undefined) payload.care = body.care;

  if (body.styleType !== undefined) {
    payload.styleType = body.styleType;
    payload.badge = body.badge || (body.styleType === 'printed' ? 'Graphic Print' : 'Plain / Solid');
  } else if (!isUpdate) {
    payload.styleType = 'plain';
    payload.badge = body.badge || 'Plain / Solid';
  } else if (body.badge !== undefined) {
    payload.badge = body.badge;
  }

  if (body.sizes !== undefined) {
    payload.sizes = parseListField(body.sizes, []);
  } else if (!isUpdate) {
    if (body.category === 'Sneakers') payload.sizes = ['40', '41', '42', '43', '44', '45'];
    else if (body.category === 'Caps') payload.sizes = ['One Size', 'S/M', 'L/XL'];
    else if (body.category === 'Jeans') payload.sizes = ['28', '30', '32', '34', '36'];
    else payload.sizes = ['S', 'M', 'L', 'XL', 'XXL'];
  }

  if (body.images !== undefined || body.imageUrl !== undefined) {
    const imgs = parseListField(body.images !== undefined ? body.images : body.imageUrl, []);
    payload.images = imgs;
  }

  if (body.sku !== undefined && String(body.sku).trim() !== '') {
    payload.sku = String(body.sku).trim().toUpperCase();
  } else if (!isUpdate) {
    const code = String(body.category || 'MRN').slice(0, 2).toUpperCase();
    const suffix = String(Date.now()).slice(-4);
    payload.sku = `MRN-${code}-${suffix}`;
  }

  if (Array.isArray(body.colors) && body.colors.length > 0) {
    payload.colors = body.colors;
  } else if (!isUpdate && payload.images && payload.images.length > 0) {
    const colorName = String(body.primaryColorName || 'Obsidian').trim() || 'Obsidian';
    const colorHex = String(body.primaryColorHex || '#1C1E22').trim() || '#1C1E22';
    const defaultGallery = payload.images.map((src, idx) => ({
      angle: idx === 0 ? 'Front View' : `Angle ${idx + 1}`,
      src
    }));
    payload.colors = [
      {
        name: colorName,
        hex: colorHex,
        image: payload.images[0],
        gallery: defaultGallery
      }
    ];
    payload.gallery = defaultGallery;
    payload.lookbookImage = payload.images[payload.images.length - 1];
  } else if (Array.isArray(body.gallery)) {
    payload.gallery = body.gallery;
  }

  if (Array.isArray(body.specs) && body.specs.length > 0) {
    payload.specs = body.specs;
  } else if (!isUpdate) {
    payload.specs = [
      payload.fabric || 'Heavyweight Cotton Blend',
      `Finish: ${payload.badge || 'Plain / Solid'}`
    ];
  }

  return payload;
}

function sendMongooseError(res, err) {
  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: details.join(' '), details });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid ID or field format.' });
  }
  if (err.code === 11000) {
    const dupField = Object.keys(err.keyPattern || {})[0] || 'field';
    return res.status(400).json({ error: `Duplicate value for unique ${dupField}.` });
  }
  return res.status(500).json({ error: 'Internal server error.' });
}

// GET /api/products — list & filter products
app.get('/api/products', async (req, res) => {
  try {
    const { category, style, q, size, color, maxPrice, featured, sort } = req.query;
    const filter = {};

    if (category && category !== 'All') {
      filter.category = new RegExp(`^${escapeRegex(category)}$`, 'i');
    }
    if (style && style !== 'All') {
      filter.styleType = style.toLowerCase();
    }
    if (size && size !== 'All') {
      filter.sizes = size;
    }
    if (color && color !== 'All') {
      filter['colors.name'] = new RegExp(`^${escapeRegex(color)}$`, 'i');
    }
    if (maxPrice !== undefined && maxPrice !== '' && !Number.isNaN(Number(maxPrice))) {
      filter.price = { $lte: Number(maxPrice) };
    }
    if (featured === 'true') {
      filter.featured = true;
    }
    if (q && String(q).trim() !== '') {
      const rx = new RegExp(escapeRegex(String(q).trim()), 'i');
      filter.$or = [{ name: rx }, { category: rx }, { description: rx }, { sku: rx }, { fabric: rx }];
    }

    let sortObj = { featured: -1, sku: 1 };
    if (sort === 'price_asc' || sort === 'price-asc') sortObj = { price: 1 };
    else if (sort === 'price_desc' || sort === 'price-desc') sortObj = { price: -1 };
    else if (sort === 'newest') sortObj = { createdAt: -1 };

    const products = await Product.find(filter).sort(sortObj);
    res.json({ count: products.length, products });
  } catch (err) {
    sendMongooseError(res, err);
  }
});

// GET /api/products/:id — single product by MongoDB ObjectId
app.get('/api/products/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid product ID format.' });
  }
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found.' });
    }
    return res.json(product);
  } catch (err) {
    return sendMongooseError(res, err);
  }
});

// POST /api/products — create product
app.post('/api/products', async (req, res) => {
  try {
    const payload = buildProductPayload(req.body || {}, false);
    const created = await Product.create(payload);
    return res.status(201).json(created);
  } catch (err) {
    return sendMongooseError(res, err);
  }
});

// PUT /api/products/:id — update product
app.put('/api/products/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid product ID format.' });
  }
  try {
    const payload = buildProductPayload(req.body || {}, true);
    if (Object.keys(payload).length === 0) {
      return res.status(400).json({ error: 'No valid update fields supplied.' });
    }
    const updated = await Product.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true
    });
    if (!updated) {
      return res.status(404).json({ error: 'Product not found.' });
    }
    return res.json(updated);
  } catch (err) {
    return sendMongooseError(res, err);
  }
});

// DELETE /api/products/:id — remove product
app.delete('/api/products/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid product ID format.' });
  }
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Product not found.' });
    }
    return res.json({ message: 'Product deleted', id: deleted._id });
  } catch (err) {
    return sendMongooseError(res, err);
  }
});

// GET /api/orders — list orders (newest first, optional ?email= filter)
app.get('/api/orders', async (req, res) => {
  try {
    const filter = {};
    if (req.query.email && String(req.query.email).trim() !== '') {
      filter.email = String(req.query.email).trim().toLowerCase();
    }
    const orders = await Order.find(filter).sort({ createdAt: -1 });
    return res.json({ count: orders.length, orders });
  } catch (err) {
    return sendMongooseError(res, err);
  }
});

// POST /api/orders — validate items against MongoDB Product & create order
app.post('/api/orders', async (req, res) => {
  try {
    const {
      customerName,
      email,
      phone,
      address,
      city,
      postalCode,
      shippingMethod = 'standard',
      items,
      promoCode = ''
    } = req.body || {};

    if (!customerName || !email || !phone || !address || !city || !postalCode) {
      return res.status(400).json({ error: 'All shipping fields (name, email, phone, address, city, postalCode) are required.' });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order must contain at least one item.' });
    }
    if (!['standard', 'express'].includes(shippingMethod)) {
      return res.status(400).json({ error: 'shippingMethod must be standard or express.' });
    }

    const verifiedItems = [];
    let subtotal = 0;

    for (const rawItem of items) {
      if (!rawItem || !mongoose.isValidObjectId(rawItem.productId)) {
        return res.status(400).json({ error: 'Each order item must reference a valid productId.' });
      }
      const qty = Number(rawItem.qty);
      if (!Number.isInteger(qty) || qty < 1 || qty > 20) {
        return res.status(400).json({ error: 'Item quantity must be an integer between 1 and 20.' });
      }
      const dbProduct = await Product.findById(rawItem.productId);
      if (!dbProduct) {
        return res.status(400).json({ error: `Referenced product ${rawItem.productId} does not exist.` });
      }
      const lineTotal = dbProduct.price * qty;
      subtotal += lineTotal;
      verifiedItems.push({
        productId: dbProduct._id,
        name: dbProduct.name,
        size: String(rawItem.size || dbProduct.sizes[0] || 'L').trim(),
        color: String(rawItem.color || (dbProduct.colors[0] && dbProduct.colors[0].name) || 'Obsidian').trim(),
        qty,
        unitPrice: dbProduct.price,
        lineTotal
      });
    }

    const normalizedPromo = String(promoCode || '').trim().toUpperCase();
    const rate = PROMOS[normalizedPromo] || 0;
    const discountAmount = Math.round(subtotal * rate);
    const shippingCost = shippingMethod === 'express' ? 25 : (subtotal >= 200 ? 0 : 15);
    const totalAmount = Math.max(0, subtotal - discountAmount + shippingCost);
    const orderNumber = 'MRN-' + Math.floor(100000 + Math.random() * 900000);

    const createdOrder = await Order.create({
      orderNumber,
      customerName: String(customerName).trim(),
      email: String(email).trim().toLowerCase(),
      phone: String(phone).trim(),
      address: String(address).trim(),
      city: String(city).trim(),
      postalCode: String(postalCode).trim(),
      shippingMethod,
      items: verifiedItems,
      promoCode: rate > 0 ? normalizedPromo : '',
      subtotal,
      discountAmount,
      shippingCost,
      totalAmount,
      status: 'confirmed'
    });

    return res.status(201).json(createdOrder);
  } catch (err) {
    return sendMongooseError(res, err);
  }
});

// Unknown API routes return JSON 404
app.use('/api', (req, res) => {
  res.status(404).json({ error: `API route ${req.method} ${req.originalUrl} not found.` });
});

async function startServer() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(`Connected to MongoDB: ${MONGO_URI}`);
    app.listen(PORT, () => {
      console.log(`MAREN backend running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  }
}

startServer();
