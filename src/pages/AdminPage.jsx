import React, { useState, useEffect, useCallback } from 'react';
import {
  fetchShops,
  addShop,
  deleteShop,
  fetchCategoriesByShop,
  addCategory,
  deleteCategory,
  fetchProductsByCategory,
  addProduct,
  deleteProduct,
} from '../services/firestoreService';
import Breadcrumbs from '../components/Breadcrumbs';
import Loader from '../components/Loader';

/* ── Tiny form helper ──────────────────────────────────────── */
function useFormFields(initial) {
  const [fields, setFields] = useState(initial);
  const set = (key) => (e) => setFields((f) => ({ ...f, [key]: e.target.value }));
  const reset = () => setFields(initial);
  return [fields, set, reset];
}

export default function AdminPage() {
  /* ── Shops ───────────────────────────────────────────── */
  const [shops, setShops] = useState([]);
  const [loadingShops, setLoadingShops] = useState(true);
  const [shopFields, setShopField, resetShop] = useFormFields({
    name: '',
    logo_url: '',
    description: '',
  });

  const refreshShops = useCallback(async () => {
    setLoadingShops(true);
    setShops(await fetchShops());
    setLoadingShops(false);
  }, []);

  useEffect(() => {
    refreshShops();
  }, [refreshShops]);

  const handleAddShop = async (e) => {
    e.preventDefault();
    if (!shopFields.name.trim()) return;
    await addShop(shopFields);
    resetShop();
    refreshShops();
  };

  const handleDeleteShop = async (id) => {
    if (!confirm('Delete this shop and all its categories?')) return;
    await deleteShop(id);
    refreshShops();
  };

  /* ── Categories ──────────────────────────────────────── */
  const [selectedShopId, setSelectedShopId] = useState('');
  const [categories, setCategories] = useState([]);
  const [loadingCats, setLoadingCats] = useState(false);
  const [catFields, setCatField, resetCat] = useFormFields({ name: '' });

  useEffect(() => {
    if (!selectedShopId) {
      setCategories([]);
      return;
    }
    setLoadingCats(true);
    fetchCategoriesByShop(selectedShopId).then((cats) => {
      setCategories(cats);
      setLoadingCats(false);
    });
  }, [selectedShopId]);

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!catFields.name.trim() || !selectedShopId) return;
    await addCategory({ name: catFields.name, shop_id: selectedShopId });
    resetCat();
    setCategories(await fetchCategoriesByShop(selectedShopId));
  };

  const handleDeleteCategory = async (id) => {
    if (!confirm('Delete this category?')) return;
    await deleteCategory(id);
    setCategories(await fetchCategoriesByShop(selectedShopId));
  };

  /* ── Products ────────────────────────────────────────── */
  const [selectedCatId, setSelectedCatId] = useState('');
  const [products, setProducts] = useState([]);
  const [loadingProds, setLoadingProds] = useState(false);
  const [prodFields, setProdField, resetProd] = useFormFields({
    name: '',
    price: '',
    image_url: '',
    description: '',
  });

  useEffect(() => {
    if (!selectedCatId) {
      setProducts([]);
      return;
    }
    setLoadingProds(true);
    fetchProductsByCategory(selectedCatId).then((prods) => {
      setProducts(prods);
      setLoadingProds(false);
    });
  }, [selectedCatId]);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!prodFields.name.trim() || !selectedCatId) return;
    await addProduct({
      ...prodFields,
      price: parseFloat(prodFields.price) || 0,
      category_id: selectedCatId,
    });
    resetProd();
    setProducts(await fetchProductsByCategory(selectedCatId));
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm('Delete this product?')) return;
    await deleteProduct(id);
    setProducts(await fetchProductsByCategory(selectedCatId));
  };

  /* ── Render ──────────────────────────────────────────── */
  return (
    <div className="container admin-page">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Admin' }]} />
      <section className="page-hero">
        <h1>Admin Dashboard</h1>
        <p>Manage shops, categories, and products. All changes go straight to Firestore.</p>
      </section>

      {/* ── Shops Section ──────────────────────────────── */}
      <section className="admin-section">
        <h2>Shops</h2>
        <div className="admin-form" role="form" onSubmit={handleAddShop}>
          <input placeholder="Shop name" value={shopFields.name} onChange={setShopField('name')} />
          <input placeholder="Logo URL" value={shopFields.logo_url} onChange={setShopField('logo_url')} />
          <input placeholder="Description" value={shopFields.description} onChange={setShopField('description')} />
          <button className="btn btn--primary" type="button" onClick={handleAddShop}>
            + Add Shop
          </button>
        </div>
        {loadingShops ? (
          <Loader />
        ) : (
          <div className="admin-list">
            {shops.map((s) => (
              <div key={s.id} className="admin-list-item">
                <span className="admin-list-item__name">{s.name}</span>
                <div className="admin-list-item__actions">
                  <button className="btn btn--danger" onClick={() => handleDeleteShop(s.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── Categories Section ─────────────────────────── */}
      <section className="admin-section">
        <h2>Categories</h2>
        <div className="admin-form">
          <select value={selectedShopId} onChange={(e) => { setSelectedShopId(e.target.value); setSelectedCatId(''); }}>
            <option value="">— Select a shop —</option>
            {shops.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <input placeholder="Category name" value={catFields.name} onChange={setCatField('name')} />
          <button
            className="btn btn--primary"
            type="button"
            onClick={handleAddCategory}
            disabled={!selectedShopId}
          >
            + Add Category
          </button>
        </div>
        {loadingCats ? (
          <Loader />
        ) : (
          <div className="admin-list">
            {categories.map((c) => (
              <div key={c.id} className="admin-list-item">
                <span className="admin-list-item__name">{c.name}</span>
                <div className="admin-list-item__actions">
                  <button className="btn btn--danger" onClick={() => handleDeleteCategory(c.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── Products Section ───────────────────────────── */}
      <section className="admin-section">
        <h2>Products</h2>
        <div className="admin-form">
          <select value={selectedCatId} onChange={(e) => setSelectedCatId(e.target.value)}>
            <option value="">— Select a category —</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <input placeholder="Product name" value={prodFields.name} onChange={setProdField('name')} />
          <input placeholder="Price" type="number" step="0.01" value={prodFields.price} onChange={setProdField('price')} />
          <input placeholder="Image URL" value={prodFields.image_url} onChange={setProdField('image_url')} />
          <input placeholder="Description" value={prodFields.description} onChange={setProdField('description')} />
          <button
            className="btn btn--primary"
            type="button"
            onClick={handleAddProduct}
            disabled={!selectedCatId}
          >
            + Add Product
          </button>
        </div>
        {loadingProds ? (
          <Loader />
        ) : (
          <div className="admin-list">
            {products.map((p) => (
              <div key={p.id} className="admin-list-item">
                <span className="admin-list-item__name">
                  {p.name} — ${p.price}
                </span>
                <div className="admin-list-item__actions">
                  <button className="btn btn--danger" onClick={() => handleDeleteProduct(p.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
