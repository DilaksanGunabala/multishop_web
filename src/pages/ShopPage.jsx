import React from 'react';
import { useParams } from 'react-router-dom';
import { fetchShopById, fetchCategoriesByShop } from '../services/firestoreService';
import { useFirestore } from '../services/useFirestore';
import Breadcrumbs from '../components/Breadcrumbs';
import CategoryCard from '../components/CategoryCard';
import Loader from '../components/Loader';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';

export default function ShopPage() {
  const { shopId } = useParams();

  const { data: shop, loading: loadingShop } = useFirestore(
    () => fetchShopById(shopId),
    [shopId]
  );

  const {
    data: categories,
    loading: loadingCats,
    error,
  } = useFirestore(() => fetchCategoriesByShop(shopId), [shopId]);

  const loading = loadingShop || loadingCats;

  return (
    <div className="container">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: shop?.name || 'Shop' },
        ]}
      />

      <section className="page-hero">
        <h1>{shop?.name || 'Loading…'}</h1>
        {shop?.description && <p>{shop.description}</p>}
      </section>

      {loading && <Loader />}
      {error && <ErrorState message={error} />}
      {!loading && !error && categories?.length === 0 && (
        <EmptyState icon="📂" message="No categories in this shop yet." />
      )}

      {!loading && !error && categories?.length > 0 && (
        <div className="card-grid card-grid--categories">
          {categories.map((cat, i) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              shopId={shopId}
              index={i}
            />
          ))}
        </div>
      )}
    </div>
  );
}
