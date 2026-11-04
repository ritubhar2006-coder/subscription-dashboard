import React, { useState } from 'react';
import { useBakery } from '../../context/BakeryContext';
import BatchPipeline from '../dashboard/BatchPipeline';

export default function FermentationView() {
  const { batches, setIsQueueBatchOpen } = useBakery();
  const [filter, setFilter] = useState('all');

  const filteredBatches = batches.filter(b => {
    if (filter === 'all') return true;
    return b.statusType === filter;
  });

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header */}
      <div className="artisan-banner">
        <div>
          <span className="font-label-sm" style={{ color: 'var(--color-outline)' }}>
            Hearth Production Schedules
          </span>
          <h1 className="font-headline-md" style={{ color: 'var(--color-on-surface)', marginTop: '0.25rem' }}>
            Live Fermentation &amp; Banneton Timelines
          </h1>
          <p className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
            Detailed status across cold retard walk-ins, ambient coil stretch proofers, and hearth deck ovens.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setIsQueueBatchOpen(true)}
        >
          <span className="material-symbols-outlined">add_circle</span>
          Queue Batch
        </button>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {[
          { id: 'all', label: 'All Stages' },
          { id: 'bulk', label: 'Bulk Fermentation' },
          { id: 'retard', label: 'Cold Retardation' },
          { id: 'ready', label: 'Stone Hearth Ready' },
          { id: 'dimpling', label: 'Focaccia Dimple' }
        ].map(tab => (
          <button
            key={tab.id}
            type="button"
            className={`btn ${filter === tab.id ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.4rem 0.85rem' }}
            onClick={() => setFilter(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <BatchPipeline batches={filteredBatches} />
    </div>
  );
}
