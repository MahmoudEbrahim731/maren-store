const mongoose = require('mongoose');

const CATEGORIES = [
  'Sweatshirts',
  'Jackets',
  'Sneakers',
  'Sportswear',
  'Jeans',
  'Sweatpants',
  'T-Shirts',
  'Caps'
];

const galleryItemSchema = new mongoose.Schema(
  {
    angle: { type: String, required: true, trim: true },
    src: { type: String, required: true, trim: true }
  },
  { _id: false }
);

const variantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    hex: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    gallery: { type: [galleryItemSchema], default: [] }
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    sku: {
      type: String,
      required: [true, 'SKU is required'],
      unique: true,
      trim: true
    },
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: CATEGORIES,
        message: 'Category must be one of the 8 MAREN apparel lines'
      }
    },
    styleType: {
      type: String,
      required: true,
      enum: {
        values: ['plain', 'printed'],
        message: 'styleType must be either plain or printed'
      },
      default: 'plain'
    },
    badge: {
      type: String,
      required: true,
      default: 'Plain / Solid',
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [1, 'Price must be at least $1']
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true
    },
    fabric: {
      type: String,
      required: true,
      default: 'Heavyweight Cotton Blend',
      trim: true
    },
    fit: {
      type: String,
      required: true,
      default: 'Relaxed modern menswear cut',
      trim: true
    },
    care: {
      type: String,
      required: true,
      default: 'Machine wash cold inside out',
      trim: true
    },
    sizes: {
      type: [String],
      required: [true, 'At least one size is required'],
      validate: {
        validator: (v) => Array.isArray(v) && v.length > 0,
        message: 'At least one size is required'
      }
    },
    colors: {
      type: [variantSchema],
      default: []
    },
    images: {
      type: [String],
      required: [true, 'At least one image path is required'],
      validate: {
        validator: (v) => Array.isArray(v) && v.length > 0,
        message: 'At least one image path is required'
      }
    },
    gallery: {
      type: [galleryItemSchema],
      default: []
    },
    lookbookImage: {
      type: String,
      default: '',
      trim: true
    },
    specs: {
      type: [String],
      default: []
    },
    stock: {
      type: Number,
      required: true,
      min: [0, 'Stock cannot be negative'],
      default: 25
    },
    featured: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
module.exports.CATEGORIES = CATEGORIES;
