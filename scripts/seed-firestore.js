/**
 * Firestore Seed Script
 * ─────────────────────
 * Run: npm run seed
 *
 * Prerequisites:
 *   1. Create a Firebase project at https://console.firebase.google.com
 *   2. Enable Firestore in the Firebase console
 *   3. Go to Project Settings → Service Accounts → Generate new private key
 *   4. Save the JSON file as `serviceAccountKey.json` in the project root
 *
 * This script populates Firestore with sample shops, categories, and products
 * so you can immediately see the website in action.
 */

import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const keyPath = resolve(__dirname, '..', 'serviceAccountKey.json');

let serviceAccount;
try {
  serviceAccount = JSON.parse(readFileSync(keyPath, 'utf-8'));
} catch {
  console.error(
    '❌  Could not find serviceAccountKey.json in the project root.\n' +
      '    Download it from Firebase Console → Project Settings → Service Accounts.\n'
  );
  process.exit(1);
}

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

/* ── Sample Data ───────────────────────────────────────────── */
const SHOPS = [
  {
    name: 'Urban Thread',
    logo_url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80',
    description: 'Contemporary fashion and streetwear for the modern urbanite.',
  },
  {
    name: 'Tech Haven',
    logo_url: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&q=80',
    description: 'Cutting-edge gadgets, accessories, and electronics.',
  },
  {
    name: 'The Green Kitchen',
    logo_url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
    description: 'Organic groceries, artisan kitchenware, and gourmet ingredients.',
  },
];

const CATEGORIES_MAP = {
  'Urban Thread': ['T-Shirts', 'Sneakers', 'Jackets', 'Accessories'],
  'Tech Haven': ['Laptops', 'Headphones', 'Smart Home', 'Cameras'],
  'The Green Kitchen': ['Cookware', 'Organic Produce', 'Spices', 'Beverages'],
};

const PRODUCTS_MAP = {
  'T-Shirts': [
    { name: 'Classic Cotton Tee', price: 29.99, image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80', description: 'Soft 100% organic cotton tee in a relaxed fit. Available in multiple colors.' },
    { name: 'Graphic Print Tee', price: 34.99, image_url: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=80', description: 'Bold artist-designed graphic print on premium cotton.' },
  ],
  'Sneakers': [
    { name: 'Air Runner X', price: 129.99, image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80', description: 'Lightweight running shoes with responsive cushioning.' },
    { name: 'Street Classic Low', price: 89.99, image_url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80', description: 'Timeless low-top silhouette for everyday wear.' },
  ],
  'Jackets': [
    { name: 'Bomber Jacket', price: 149.99, image_url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80', description: 'Classic bomber with quilted lining and ribbed cuffs.' },
  ],
  'Accessories': [
    { name: 'Leather Wallet', price: 49.99, image_url: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80', description: 'Genuine leather bifold wallet with RFID protection.' },
    { name: 'Canvas Backpack', price: 69.99, image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80', description: 'Durable canvas daypack with padded laptop sleeve.' },
  ],
  'Laptops': [
    { name: 'ProBook Ultra 15"', price: 1299.99, image_url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80', description: 'Slim 15-inch laptop with M-series chip, 16 GB RAM, 512 GB SSD.' },
    { name: 'DevStation 14"', price: 999.99, image_url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80', description: 'Developer-focused laptop with Linux pre-installed.' },
  ],
  'Headphones': [
    { name: 'Studio ANC 700', price: 249.99, image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80', description: 'Premium over-ear headphones with active noise cancellation.' },
    { name: 'Sport Buds Pro', price: 119.99, image_url: 'https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=600&q=80', description: 'Sweat-proof wireless earbuds with 8-hour battery life.' },
  ],
  'Smart Home': [
    { name: 'Smart Speaker Mini', price: 59.99, image_url: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=600&q=80', description: 'Compact voice assistant with room-filling sound.' },
  ],
  'Cameras': [
    { name: 'Mirrorless Alpha 7', price: 1799.99, image_url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80', description: 'Full-frame mirrorless camera for professional photographers.' },
  ],
  'Cookware': [
    { name: 'Cast Iron Skillet', price: 44.99, image_url: 'https://images.unsplash.com/photo-1585664811087-47f65abbad64?w=600&q=80', description: 'Pre-seasoned 12-inch cast iron skillet — oven safe to 500 °F.' },
    { name: 'Ceramic Knife Set', price: 79.99, image_url: 'https://images.unsplash.com/photo-1593618998160-e34014e67546?w=600&q=80', description: 'Ultra-sharp ceramic knives that stay sharper longer.' },
  ],
  'Organic Produce': [
    { name: 'Seasonal Fruit Box', price: 35.00, image_url: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600&q=80', description: 'Weekly curated box of seasonal organic fruits.' },
  ],
  'Spices': [
    { name: 'World Spice Collection', price: 28.99, image_url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80', description: '12-jar set of single-origin spices from around the world.' },
  ],
  'Beverages': [
    { name: 'Cold Brew Concentrate', price: 18.99, image_url: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80', description: 'Smooth, low-acid cold brew concentrate — makes 8 cups.' },
    { name: 'Matcha Powder (Ceremonial)', price: 32.00, image_url: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600&q=80', description: 'Stone-ground Japanese ceremonial-grade matcha.' },
  ],
};

/* ── Seed Logic ────────────────────────────────────────────── */
async function seed() {
  console.log('🌱  Seeding Firestore…\n');

  for (const shopData of SHOPS) {
    // Create shop
    const shopRef = await db.collection('shops').add(shopData);
    console.log(`  🏪  Shop: ${shopData.name}  (${shopRef.id})`);

    const catNames = CATEGORIES_MAP[shopData.name] || [];
    for (const catName of catNames) {
      // Create category
      const catRef = await db.collection('categories').add({
        name: catName,
        shop_id: shopRef.id,
      });
      console.log(`    📂  Category: ${catName}  (${catRef.id})`);

      const prods = PRODUCTS_MAP[catName] || [];
      for (const prod of prods) {
        const prodRef = await db.collection('products').add({
          ...prod,
          category_id: catRef.id,
        });
        console.log(`      📦  Product: ${prod.name}  (${prodRef.id})`);
      }
    }
  }

  console.log('\n✅  Seeding complete!');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
