import React from 'react';

export default function EmptyState({ icon = '📭', message = 'Nothing here yet.' }) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">{icon}</div>
      <p>{message}</p>
    </div>
  );
}
