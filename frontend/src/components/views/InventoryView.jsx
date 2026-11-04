import React from 'react';
import GrainInventory from '../dashboard/GrainInventory';
import { useBakery } from '../../context/BakeryContext';

export default function InventoryView() {
  const { addToast } = useBakery();

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div className="artisan-banner">
        <div>
          <span className="font-label-sm" style={{ color: 'var(--color-outline)' }}>
            Stoneground Grain Provenance
          </span>
          <h1 className="font-headline-md" style={{ color: 'var(--color-on-surface)', marginTop: '0.25rem' }}>
            Flour &amp; Grain Inventory Hub
          </h1>
          <p className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
            Silo weight telemetry, moisture levels, extraction percentages, and direct mill partner orders.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => addToast('Grain moisture audit completed: All silos within optimal 11.2% - 13.5% range.', 'success')}
        >
          <span className="material-symbols-outlined">analytics</span>
          Run Moisture Audit
        </button>
      </div>

      <GrainInventory />
    </div>
  );
}
