import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase';

/* ── Collection names from env ─────────────────────────────── */
const SHOPS = import.meta.env.VITE_COLLECTION_SHOPS || 'shops';
const CATEGORIES = import.meta.env.VITE_COLLECTION_CATEGORIES || 'categories';
const PRODUCTS = import.meta.env.VITE_COLLECTION_PRODUCTS || 'products';
const REVIEWS = 'reviews';

/* ── Helpers ───────────────────────────────────────────────── */
const snapToArray = (snap) =>
  snap.docs.map((d) => ({ id: d.id, ...d.data() }));

const snapToDoc = (snap) =>
  snap.exists() ? { id: snap.id, ...snap.data() } : null;

/* ── Shops ─────────────────────────────────────────────────── */
export async function fetchShops() {
  const snap = await getDocs(collection(db, SHOPS));
  return snapToArray(snap);
}

export async function fetchShopById(shopId) {
  const snap = await getDoc(doc(db, SHOPS, shopId));
  return snapToDoc(snap);
}

/* ── Categories ────────────────────────────────────────────── */
export async function fetchCategoriesByShop(shopId) {
  const q = query(
    collection(db, CATEGORIES),
    where('shop_id', '==', shopId)
  );
  const snap = await getDocs(q);
  return snapToArray(snap);
}

export async function fetchCategoryById(categoryId) {
  const snap = await getDoc(doc(db, CATEGORIES, categoryId));
  return snapToDoc(snap);
}

/* ── Products ──────────────────────────────────────────────── */
export async function fetchProductsByCategory(categoryId) {
  const q = query(
    collection(db, PRODUCTS),
    where('category_id', '==', categoryId)
  );
  const snap = await getDocs(q);
  return snapToArray(snap);
}

export async function fetchProductById(productId) {
  const snap = await getDoc(doc(db, PRODUCTS, productId));
  return snapToDoc(snap);
}

export async function searchProducts(searchTerm) {
  // Firestore doesn't support full-text search natively.
  // We fetch all products and filter client-side for small datasets.
  // For production, use Algolia or Typesense integration.
  const snap = await getDocs(collection(db, PRODUCTS));
  const all = snapToArray(snap);
  const term = searchTerm.toLowerCase();
  return all.filter(
    (p) =>
      p.name?.toLowerCase().includes(term) ||
      p.description?.toLowerCase().includes(term)
  );
}

export async function fetchProductsByShop(shopId) {
  // First get all categories for this shop, then products
  const cats = await fetchCategoriesByShop(shopId);
  const catIds = cats.map((c) => c.id);
  if (catIds.length === 0) return [];

  // Firestore 'in' queries support max 30 items
  const chunks = [];
  for (let i = 0; i < catIds.length; i += 30) {
    chunks.push(catIds.slice(i, i + 30));
  }

  let products = [];
  for (const chunk of chunks) {
    const q = query(
      collection(db, PRODUCTS),
      where('category_id', 'in', chunk)
    );
    const snap = await getDocs(q);
    products = products.concat(snapToArray(snap));
  }
  return products;
}

/* ── Reviews ───────────────────────────────────────────────── */
export async function fetchReviewsByProduct(productId) {
  const q = query(
    collection(db, REVIEWS),
    where('product_id', '==', productId)
  );
  const snap = await getDocs(q);
  return snapToArray(snap);
}

export async function addReview({ productId, userId, userName, rating, text }) {
  return addDoc(collection(db, REVIEWS), {
    product_id: productId,
    user_id: userId,
    user_name: userName,
    rating,
    text,
    created_at: serverTimestamp(),
  });
}

/* ── Admin CRUD ────────────────────────────────────────────── */
export async function addShop(data) {
  return addDoc(collection(db, SHOPS), data);
}
export async function updateShop(id, data) {
  return updateDoc(doc(db, SHOPS, id), data);
}
export async function deleteShop(id) {
  return deleteDoc(doc(db, SHOPS, id));
}

export async function addCategory(data) {
  return addDoc(collection(db, CATEGORIES), data);
}
export async function updateCategory(id, data) {
  return updateDoc(doc(db, CATEGORIES, id), data);
}
export async function deleteCategory(id) {
  return deleteDoc(doc(db, CATEGORIES, id));
}

export async function addProduct(data) {
  return addDoc(collection(db, PRODUCTS), data);
}
export async function updateProduct(id, data) {
  return updateDoc(doc(db, PRODUCTS, id), data);
}
export async function deleteProduct(id) {
  return deleteDoc(doc(db, PRODUCTS, id));
}
