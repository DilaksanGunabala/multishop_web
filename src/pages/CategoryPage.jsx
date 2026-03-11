import React, { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  fetchShopById,
  fetchCategoryById,
  fetchProductsByCategory,
} from '../services/firestoreService';
import { useFirestore } from '../services/useFirestore';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';

const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'name-asc', label: 'Name: A → Z' },
];

export default function CategoryPage() {
  const { shopId, categoryId } = useParams();
  const [sort, setSort] = useState('default');
  const [maxPrice, setMaxPrice] = useState('');

  const { data: shop } = useFirestore(() => fetchShopById(shopId), [shopId]);
  const { data: category } = useFirestore(
    () => fetchCategoryById(categoryId),
    [categoryId]
  );
  const {
    data: products,
    loading,
    error,
  } = useFirestore(() => fetchProductsByCategory(categoryId), [categoryId]);

  const filtered = useMemo(() => {
    if (!products) return [];
    let list = [...products];

    // Price filter
    if (maxPrice !== '') {
      const cap = parseFloat(maxPrice);
      if (!isNaN(cap)) list = list.filter((p) => (p.price ?? 0) <= cap);
    }

    // Sort
    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
        break;
      case 'price-desc':
        list.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
        break;
      case 'name-asc':
        list.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
        break;
      default:
        break;
    }

    return list;
  }, [products, sort, maxPrice]);

  return (
    <div className="container">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: shop?.name || 'Shop', to: `/shop/${shopId}` },
          { label: category?.name || 'Category' },
        ]}
      />

      <section className="page-hero">
        <h1>{category?.name || 'Loading…'}</h1>
      </section>

      {/* Filter bar */}
      {!loading && products?.length > 0 && (
        <div className="filter-bar">
          <label htmlFor="sort">Sort by:</label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>

          <label htmlFor="maxPrice">Max price ($):</label>
          <input
            id="maxPrice"
            type="number"
            min="0"
            step="any"
            placeholder="Any"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            style={{ width: 100 }}
          />
        </div>
      )}

      {loading && <Loader />}
      {error && <ErrorState message={error} />}
      {!loading && !error && filtered.length === 0 && (
        <EmptyState icon="📦" message="No products match your criteria." />
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="card-grid card-grid--products">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              shopId={shopId}
              categoryId={categoryId}
            />
          ))}
        </div>
      )}
    </div>
  );
}
