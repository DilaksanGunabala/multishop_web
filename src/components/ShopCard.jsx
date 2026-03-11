import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ShopCard({ shop }) {
  const navigate = useNavigate();

  return (
    <article
      className="shop-card animate-in"
      onClick={() => navigate(`/shop/${shop.id}`)}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/shop/${shop.id}`)}
    >
      <div className="shop-card__img-wrap">
        {shop.logo_url ? (
          <img src={shop.logo_url} alt={shop.name} loading="lazy" />
        ) : (
          <div className="shop-card__logo-fallback">
            {shop.name?.charAt(0)?.toUpperCase() || '?'}
          </div>
        )}
      </div>
      <div className="shop-card__body">
        <h3 className="shop-card__name">{shop.name}</h3>
        <p className="shop-card__desc">{shop.description}</p>
      </div>
    </article>
  );
}
