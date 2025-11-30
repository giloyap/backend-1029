const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const Product = require("../models/Product");

// Products from frontend
const products = [
  { name: "Wireless Headphones", price: 99.99, description: "Premium noise-cancelling wireless headphones with 30-hour battery life", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop", category: "Electronics", stock: 50 },
  { name: "Smart Watch", price: 249.99, description: "Fitness tracker with heart rate monitor and GPS", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop", category: "Electronics", stock: 30 },
  { name: "Laptop Backpack", price: 49.99, description: "Durable waterproof backpack with padded laptop compartment", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop", category: "Accessories", stock: 75 },
  { name: "Coffee Maker", price: 79.99, description: "Programmable coffee maker with thermal carafe", image: "https://images.unsplash.com/photo-1517668808823-d6c45927e6fd?w=800&h=600&fit=crop", category: "Appliances", stock: 40 },
  { name: "Running Shoes", price: 129.99, description: "Lightweight running shoes with cushioned sole", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop", category: "Footwear", stock: 60 },
  { name: "Bluetooth Speaker", price: 59.99, description: "Portable waterproof speaker with 360-degree sound", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=600&fit=crop", category: "Electronics", stock: 45 },
  { name: "Yoga Mat", price: 29.99, description: "Non-slip yoga mat with carrying strap", image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&h=600&fit=crop", category: "Fitness", stock: 80 },
  { name: "Desk Lamp", price: 39.99, description: "LED desk lamp with adjustable brightness and color temperature", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&h=600&fit=crop", category: "Home", stock: 55 },
  { name: "Wireless Mouse", price: 24.99, description: "Ergonomic wireless mouse with long battery life", image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=800&h=600&fit=crop", category: "Electronics", stock: 100 },
  { name: "Water Bottle", price: 19.99, description: "Insulated stainless steel water bottle keeps drinks cold for 24 hours", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&h=600&fit=crop", category: "Accessories", stock: 120 },
  { name: "Phone Case", price: 14.99, description: "Protective phone case with shock absorption", image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&h=600&fit=crop", category: "Accessories", stock: 150 },
  { name: "Tablet Stand", price: 34.99, description: "Adjustable tablet stand for desk or bed", image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&h=600&fit=crop", category: "Accessories", stock: 65 },
  { name: "Wireless Charger", price: 29.99, description: "Fast wireless charging pad for compatible devices", image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&h=600&fit=crop", category: "Electronics", stock: 70 },
  { name: "Backpack", price: 44.99, description: "Stylish everyday backpack with multiple compartments", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop", category: "Accessories", stock: 85 },
  { name: "Sunglasses", price: 79.99, description: "UV protection sunglasses with polarized lenses", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=600&fit=crop", category: "Accessories", stock: 50 },
  { name: "Keyboard", price: 89.99, description: "Mechanical keyboard with RGB backlighting", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&h=600&fit=crop", category: "Electronics", stock: 40 },
  { name: "Monitor Stand", price: 54.99, description: "Ergonomic monitor stand with storage space", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&h=600&fit=crop", category: "Home", stock: 35 },
  { name: "USB-C Hub", price: 39.99, description: "Multi-port USB-C hub with HDMI and card reader", image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=800&h=600&fit=crop", category: "Electronics", stock: 60 },
  { name: "Desk Organizer", price: 24.99, description: "Bamboo desk organizer with multiple compartments", image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&h=600&fit=crop", category: "Home", stock: 90 },
  { name: "Cable Management", price: 12.99, description: "Cable clips and organizers for tidy workspace", image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&h=600&fit=crop", category: "Accessories", stock: 200 }
];

async function seedProducts() {
  try {
    // Check if MONGODB_URI or ATLAS_URI is set
    const mongoUri = process.env.MONGODB_URI || process.env.ATLAS_URI;
    if (!mongoUri) {
      console.error("❌ Error: MONGODB_URI or ATLAS_URI is not set in your .env file");
      console.error("💡 Please add one of these to your .env file:");
      console.error("   MONGODB_URI=your_mongodb_connection_string");
      console.error("   OR");
      console.error("   ATLAS_URI=your_mongodb_connection_string");
      process.exit(1);
    }

    console.log("🔗 Connecting to MongoDB...");
    // Connect to MongoDB
    try {
      await mongoose.connect(mongoUri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log("✅ Connected to MongoDB");
    } catch (connectError) {
      if (connectError.message.includes("authentication failed") || connectError.code === 8000) {
        console.error("❌ Authentication failed!");
        console.error("💡 Possible issues:");
        console.error("   1. Wrong username or password in connection string");
        console.error("   2. Password contains special characters (need URL encoding)");
        console.error("   3. User doesn't have proper permissions");
        console.error("   4. IP address not whitelisted in MongoDB Atlas");
        console.error("\n📝 Check your ATLAS_URI in .env file:");
        console.error("   Format: mongodb+srv://username:password@cluster.mongodb.net/database");
        throw connectError;
      }
      throw connectError;
    }

    // Clear existing products (optional - comment out if you want to keep existing)
    // await Product.deleteMany({});
    // console.log("🗑️  Cleared existing products");

    // Check if products already exist
    const existingProducts = await Product.countDocuments();
    if (existingProducts > 0) {
      console.log(`⚠️  Found ${existingProducts} existing products. Skipping seed.`);
      console.log("💡 To re-seed, delete existing products first or modify this script.");
      process.exit(0);
    }

    // Insert products
    const insertedProducts = await Product.insertMany(products);
    console.log(`✅ Successfully seeded ${insertedProducts.length} products`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding products:", error);
    process.exit(1);
  }
}

seedProducts();

