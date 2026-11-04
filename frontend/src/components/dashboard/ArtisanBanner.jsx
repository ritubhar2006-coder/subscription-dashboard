import React from 'react';
import { useBakery } from '../../context/BakeryContext';

export default function ArtisanBanner() {
  const { setIsQueueBatchOpen, setIsExportManifestOpen } = useBakery();

  return (
    <div className="artisan-banner">
      <div className="banner-left">
        <div className="banner-icon-box">
          <span className="material-symbols-outlined" style={{ fontSize: '1.75rem' }}>
            bakery_dining
          </span>
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
            <span className="font-label-sm" style={{ color: 'var(--color-outline)' }}>
              Hearth Ledger &amp; Dispatch
            </span>
            <span className="badge badge-sage">
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--color-tertiary)' }} className="animate-pulse"></span>
              Deck Ovens 1–3 Fired
            </span>
          </div>
          <h1 className="font-headline-md" style={{ color: 'var(--color-on-surface)' }}>
            Daily Sourdough Operations &amp; Member Fulfillment
          </h1>
        </div>
      </div>

      <div className="banner-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setIsExportManifestOpen(true)}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '1.1rem' }}>
            receipt_long
          </span>
          Export Bake Manifest
        </button>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setIsQueueBatchOpen(true)}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '1.1rem' }}>
            add_circle
          </span>
          Queue Custom Batch
        </button>
      </div>
    </div>
  );
}
