import React from 'react';
import { useBakery } from '../../context/BakeryContext';

export default function GrainInventory() {
  const { grains, addToast } = useBakery();

  return (
    <div className="artisan-board" style={{ backgroundColor: 'var(--color-surface-container-low)', marginBottom: 0 }}>
      {/* Header */}
      <div className="board-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)', fontSize: '1.5rem' }}>
              grain
            </span>
            <h3 className="font-headline-md" style={{ color: 'var(--color-on-surface)' }}>
              Stoneground Grain Stock &amp; Silo Balance
            </h3>
          </div>
          <p className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
            Fresh-milled flour stocks from local regional farm partners
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => addToast('Mill dispatch order confirmed for Tuesday delivery (Maine Grains & Wild Hive).', 'success')}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '1.1rem' }}>local_shipping</span>
          Mill Order Scheduled (Tuesday)
        </button>
      </div>

      {/* Grain Silos Grid */}
      <div className="grain-grid">
        {grains.map(item => {
          const isReorder = item.statusType === 'reorder';
          return (
            <div key={item.id} className="grain-card">
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.35rem' }}>
                  <span className="font-label-sm" style={{ color: isReorder ? 'var(--color-secondary)' : 'var(--color-primary)', fontWeight: 700 }}>
                    {item.mill}
                  </span>
                  <span className={`badge ${isReorder ? 'badge-caramel' : 'badge-sage'}`}>
                    {item.status}
                  </span>
                </div>
                <h4 className="font-headline-sm" style={{ fontSize: '1rem', color: 'var(--color-on-surface)', marginBottom: '0.25rem' }}>
                  {item.name}
                </h4>
                <span className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
                  {item.provenance}
                </span>
              </div>

              <div style={{ marginTop: '1.25rem', paddingTop: '0.75rem', borderTop: '1px solid var(--color-flour-dust)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} className="font-label-sm">
                <span style={{ color: 'var(--color-outline)' }}>In Stock</span>
                <span className="font-metric" style={{ fontSize: '1.25rem', color: isReorder ? 'var(--color-secondary)' : 'var(--color-on-surface)' }}>
                  {item.stockKg.toLocaleString()} kg
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
