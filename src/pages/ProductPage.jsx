import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  fetchShopById,
  fetchCategoryById,
  fetchProductById,
  fetchReviewsByProduct,
} from '../services/firestoreService';
import { useFirestore } from '../services/useFirestore';
import Breadcrumbs from '../components/Breadcrumbs';
import StarRating from '../components/StarRating';
import Loader from '../components/Loader';
import ErrorState from '../components/ErrorState';

export default function ProductPage() {
  const { shopId, categoryId, productId } = useParams();
  const [activeImg, setActiveImg] = useState(0);

  const { data: shop } = useFirestore(() => fetchShopById(shopId), [shopId]);
  const { data: category } = useFirestore(
    () => fetchCategoryById(categoryId),
    [categoryId]
  );
  const {
    data: product,
    loading,
    error,
  } = useFirestore(() => fetchProductById(productId), [productId]);

  const { data: reviews } = useFirestore(
    () => fetchReviewsByProduct(productId),
    [productId]
  );

  const formatPrice = (price) => {
    if (price == null) return '—';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  // Support multiple images via `images` array field or fallback to single image_url
  const images = product?.images?.length
    ? product.images
    : product?.image_url
    ? [product.image_url]
    : [];

  const avgRating =
    reviews && reviews.length > 0
      ? reviews.reduce((s, r) => s + (r.rating || 0), 0) / reviews.length
      : 0;

  return (
    <div className="container">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: shop?.name || 'Shop', to: `/shop/${shopId}` },
          {
            label: category?.name || 'Category',
            to: `/shop/${shopId}/category/${categoryId}`,
          },
          { label: product?.name || 'Product' },
        ]}
      />

      {loading && <Loader />}
      {error && <ErrorState message={error} />}

      {!loading && !error && product && (
        <>
          <div className="product-detail">
            {/* Gallery */}
            <div className="product-detail__gallery">
              <div className="product-detail__main-img">
                {images.length > 0 ? (
                  <img src={images[activeImg]} alt={product.name} />
                ) : (
                  <div className="product-detail__main-img-fallback">📷</div>
                )}
              </div>

              {images.length > 1 && (
                <div className="product-detail__thumbs">
                  {images.map((url, i) => (
                    <button
                      key={i}
                      className={`product-detail__thumb ${
                        i === activeImg ? 'product-detail__thumb--active' : ''
                      }`}
                      onClick={() => setActiveImg(i)}
                    >
                      <img src={url} alt={`${product.name} ${i + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="product-detail__info">
              <h1>{product.name}</h1>

              {reviews && reviews.length > 0 && (
                <div style={{ marginBottom: '0.5rem' }}>
                  <StarRating rating={avgRating} />{' '}
                  <span style={{ color: 'var(--clr-ink-muted)', fontSize: '0.85rem' }}>
                    ({reviews.length} review{reviews.length !== 1 ? 's' : ''})
                  </span>
                </div>
              )}

              <div className="product-detail__price">
                {formatPrice(product.price)}
              </div>

              <p className="product-detail__desc">{product.description}</p>
            </div>
          </div>

          {/* Reviews */}
          {reviews && reviews.length > 0 && (
            <section className="reviews-section">
              <h2>Customer Reviews</h2>
              {reviews.map((r) => (
                <div key={r.id} className="review-card">
                  <div className="review-card__header">
                    <span className="review-card__author">
                      {r.user_name || 'Anonymous'}
                    </span>
                    <StarRating rating={r.rating} />
                  </div>
                  <p className="review-card__text">{r.text}</p>
                </div>
              ))}
            </section>
          )}
        </>
      )}
    </div>
  );
}
