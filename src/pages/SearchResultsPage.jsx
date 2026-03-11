import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchProducts } from '../services/firestoreService';
import { useFirestore } from '../services/useFirestore';
import Breadcrumbs from '../components/Breadcrumbs';
import Loader from '../components/Loader';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';

export default function SearchResultsPage() {
  const [params] = useSearchParams();
  const q = params.get('q') || '';

  const { data: results, loading, error } = useFirestore(
    () => searchProducts(q),
    [q]
  );

  const formatPrice = (price) => {
    if (price == null) return '—';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  return (
    <div className="container">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: `Search: "${q}"` }]} />

      <section className="page-hero">
        <h1>Search Results</h1>
        {results && (
          <p className="search-results__count">
            {results.length} product{results.length !== 1 ? 's' : ''} found for
            &ldquo;{q}&rdquo;
          </p>
        )}
      </section>

      {loading && <Loader />}
      {error && <ErrorState message={error} />}
      {!loading && !error && results?.length === 0 && (
        <EmptyState icon="🔍" message={`No products match "${q}".`} />
      )}

      {!loading && !error && results?.length > 0 && (
        <div className="card-grid card-grid--products">
          {results.map((product) => (
            <article key={product.id} className="product-card animate-in">
              <div className="product-card__img-wrap">
                {product.image_url ? (
                  <img src={product.image_url} alt={product.name} loading="lazy" />
                ) : (
                  <div className="product-card__img-fallback">📷</div>
                )}
              </div>
              <div className="product-card__body">
                <h3 className="product-card__name">{product.name}</h3>
                <p className="product-card__desc">{product.description}</p>
                <span className="product-card__price">
                  {formatPrice(product.price)}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
