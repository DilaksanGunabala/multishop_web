import React from 'react';
import { fetchShops } from '../services/firestoreService';
import { useFirestore } from '../services/useFirestore';
import ShopCard from '../components/ShopCard';
import Loader from '../components/Loader';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';

export default function HomePage() {
  const { data: shops, loading, error } = useFirestore(fetchShops, []);

  return (
    <div className="container">
      <section className="page-hero">
        <h1>Explore Our Shops</h1>
        <p>
          Discover unique stores and their curated collections — every piece of
          data is loaded live from Firestore.
        </p>
      </section>

      {loading && <Loader />}
      {error && <ErrorState message={error} />}
      {!loading && !error && shops?.length === 0 && (
        <EmptyState
          icon="🏪"
          message="No shops available yet. Add some via the Admin panel!"
        />
      )}

      {!loading && !error && shops?.length > 0 && (
        <div className="card-grid card-grid--shops">
          {shops.map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>
      )}
    </div>
  );
}
