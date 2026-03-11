import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ProductCard({ product, shopId, categoryId }) {
  const navigate = useNavigate();
  const path = `/shop/${shopId}/category/${categoryId}/product/${product.id}`;

  const formatPrice = (price) => {
    if (price == null) return '—';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  return (
    <article
      className="product-card animate-in"
      onClick={() => navigate(path)}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate(path)}
    >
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
        <span className="product-card__price">{formatPrice(product.price)}</span>
      </div>
    </article>
  );
}
