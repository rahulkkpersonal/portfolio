const Product = require('../models/Product.js');
const products = require('../data/products.js');

const seedDatabase = async () => {
  try {
    // Clear existing products
    await Product.deleteMany({});
    console.log('Previous products cleared.');

    // Insert the placeholder product data
    await Product.insertMany(products);
    console.log('Database seeded successfully with placeholder products.');
  } catch (error) {
    console.error('Error seeding the database:', error);
    // We don't want to kill the server process if seeding fails,
    // but we need to know it happened.
  }
};

module.exports = seedDatabase;