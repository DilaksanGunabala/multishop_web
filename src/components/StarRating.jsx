import React from 'react';

export default function StarRating({ rating = 0, max = 5 }) {
  return (
    <span className="review-card__stars" aria-label={`${rating} out of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => (i < Math.round(rating) ? '★' : '☆')).join('')}
    </span>
  );
}
