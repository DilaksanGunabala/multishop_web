import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
      <h1 style={{ fontSize: '5rem', marginBottom: '0.5rem', opacity: 0.15 }}>404</h1>
      <h2>Page Not Found</h2>
      <p style={{ color: 'var(--clr-ink-muted)', margin: '1rem 0 2rem' }}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn btn--primary">
        Back to Home
      </Link>
    </div>
  );
}
