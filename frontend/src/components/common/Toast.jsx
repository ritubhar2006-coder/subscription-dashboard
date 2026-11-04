import React from 'react';
import { useBakery } from '../../context/BakeryContext';

export default function Toast() {
  const { toasts } = useBakery();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className="toast">
          <span className="material-symbols-outlined" style={{ color: t.type === 'success' ? 'var(--color-tertiary-fixed)' : 'var(--color-primary-fixed)' }}>
            {t.type === 'success' ? 'check_circle' : 'info'}
          </span>
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}
