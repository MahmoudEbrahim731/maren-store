require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const { products } = require('./data');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/maren_db';

async function seedDatabase() {
  try {
    await mongoose.connect(MONGO_URI);
    await Product.deleteMany({});
    const inserted = await Product.insertMany(products);
    console.log(`Seeded ${inserted.length} MAREN products into MongoDB (${MONGO_URI}).`);
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('Database seeding failed:', err.message);
    try {
      await mongoose.connection.close();
    } catch (_) {}
    process.exit(1);
  }
}

seedDatabase();
