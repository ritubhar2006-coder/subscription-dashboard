import React, { useState } from 'react';
import { useBakery } from '../../context/BakeryContext';

export default function QueueBatchModal() {
  const { isQueueBatchOpen, setIsQueueBatchOpen, queueBatch } = useBakery();

  const [name, setName] = useState('Heritage Einkorn Miche');
  const [hydration, setHydration] = useState(80);
  const [grain, setGrain] = useState('Stoneground Einkorn & Rouge de Bordeaux');
  const [boules, setBoules] = useState(64);
  const [coreTemp, setCoreTemp] = useState(76.8);
  const [location, setLocation] = useState('Proofer Box 1 (78°F)');

  if (!isQueueBatchOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    queueBatch({
      name,
      hydration,
      grain,
      boules,
      coreTemp,
      location
    });
  };

  return (
    <div className="modal-backdrop" onClick={() => setIsQueueBatchOpen(false)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)' }}>
              add_circle
            </span>
            <h3 className="font-headline-sm" style={{ color: 'var(--color-on-surface)' }}>
              Queue Custom Dough Batch
            </h3>
          </div>
          <button
            type="button"
            className="btn-icon"
            onClick={() => setIsQueueBatchOpen(false)}
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Bread Variety &amp; Description</label>
              <input
                type="text"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">Hydration Percentage (%)</label>
                <input
                  type="number"
                  className="form-input"
                  value={hydration}
                  onChange={(e) => setHydration(e.target.value)}
                  min="50"
                  max="95"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Batch Yield (Loaves / Boules)</label>
                <input
                  type="number"
                  className="form-input"
                  value={boules}
                  onChange={(e) => setBoules(e.target.value)}
                  min="12"
                  max="200"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Flour Blend &amp; Mill Provenance</label>
              <input
                type="text"
                className="form-input"
                value={grain}
                onChange={(e) => setGrain(e.target.value)}
                required
              />
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">Target Core Temperature (°F)</label>
                <input
                  type="number"
                  step="0.1"
                  className="form-input"
                  value={coreTemp}
                  onChange={(e) => setCoreTemp(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Initial Fermentation Chamber</label>
                <select
                  className="form-select"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                >
                  <option value="Proofer Box 1 (78°F)">Proofer Box 1 (78°F)</option>
                  <option value="Proofer Box 2 (78°F)">Proofer Box 2 (78°F)</option>
                  <option value="Ambient Bench A (74°F)">Ambient Bench A (74°F)</option>
                  <option value="Walk-in A (38°F)">Walk-in A (38°F - Direct Retard)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setIsQueueBatchOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>
                check
              </span>
              Queue into Bake Pipeline
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
