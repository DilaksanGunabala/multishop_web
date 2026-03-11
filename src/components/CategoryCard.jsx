import React from 'react';
import { useNavigate } from 'react-router-dom';

const CATEGORY_ICONS = ['🛍', '📦', '🎨', '🔧', '📱', '👕', '🍕', '📚', '💎', '🏠'];

export default function CategoryCard({ category, shopId, index = 0 }) {
  const navigate = useNavigate();
  const icon = CATEGORY_ICONS[index % CATEGORY_ICONS.length];

  return (
    <article
      className="category-card animate-in"
      onClick={() => navigate(`/shop/${shopId}/category/${category.id}`)}
      role="link"
      tabIndex={0}
      onKeyDown={(e) =>
        e.key === 'Enter' && navigate(`/shop/${shopId}/category/${category.id}`)
      }
    >
      <div className="category-card__icon">{icon}</div>
      <h3 className="category-card__name">{category.name}</h3>
    </article>
  );
}
