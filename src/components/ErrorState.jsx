import React from 'react';

export default function ErrorState({ message }) {
  return (
    <div className="error-state">
      <div className="error-state__icon">⚠</div>
      <p>{message || 'Something went wrong. Please try again.'}</p>
    </div>
  );
}
