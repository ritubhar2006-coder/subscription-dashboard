import React from 'react';
import RouteLogistics from '../dashboard/RouteLogistics';
import { useBakery } from '../../context/BakeryContext';

export default function RoutesView() {
  const { setIsExportManifestOpen } = useBakery();

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div className="artisan-banner">
        <div>
          <span className="font-label-sm" style={{ color: 'var(--color-outline)' }}>
            Fulfillment &amp; Electric Fleet
          </span>
          <h1 className="font-headline-md" style={{ color: 'var(--color-on-surface)', marginTop: '0.25rem' }}>
            Daily Delivery Routes &amp; Drop Portals
          </h1>
          <p className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
            Live status of refrigerated and insulated bread courier vehicles across the Hudson Valley.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setIsExportManifestOpen(true)}
        >
          <span className="material-symbols-outlined">receipt_long</span>
          Export Driver Manifest
        </button>
      </div>

      <div style={{ maxWidth: '800px' }}>
        <RouteLogistics />
      </div>
    </div>
  );
}
