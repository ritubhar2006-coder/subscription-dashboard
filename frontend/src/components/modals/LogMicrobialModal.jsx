import React, { useState } from 'react';
import { useBakery } from '../../context/BakeryContext';

export default function LogMicrobialModal() {
  const { isLogMicrobialOpen, setIsLogMicrobialOpen, starterData, logMicrobialReading } = useBakery();

  const [ph, setPh] = useState(starterData.ph);
  const [riseMultiplier, setRiseMultiplier] = useState(starterData.riseMultiplier);
  const [chamberTemp, setChamberTemp] = useState(starterData.chamberTemp);

  if (!isLogMicrobialOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    logMicrobialReading({ ph, riseMultiplier, chamberTemp });
  };

  return (
    <div className="modal-backdrop" onClick={() => setIsLogMicrobialOpen(false)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)' }}>
              edit_note
            </span>
            <h3 className="font-headline-sm" style={{ color: 'var(--color-on-surface)' }}>
              Log Microbial &amp; Acidity Telemetry
            </h3>
          </div>
          <button
            type="button"
            className="btn-icon"
            onClick={() => setIsLogMicrobialOpen(false)}
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <p className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
              Record digital probe readings from the Eleanor starter chamber to update the fermentation health index.
            </p>

            <div className="form-group">
              <label className="form-label">Acidity Level (pH Probe)</label>
              <input
                type="number"
                step="0.01"
                min="3.0"
                max="5.0"
                className="form-input"
                value={ph}
                onChange={(e) => setPh(e.target.value)}
                required
              />
              <span className="font-label-sm" style={{ color: 'var(--color-tertiary)' }}>
                Target range: 3.80 – 3.95 (Optimal lactic/acetic acid balance)
              </span>
            </div>

            <div className="form-group">
              <label className="form-label">Rise Expansion Multiplier</label>
              <input
                type="number"
                step="0.1"
                min="1.0"
                max="5.0"
                className="form-input"
                value={riseMultiplier}
                onChange={(e) => setRiseMultiplier(e.target.value)}
                required
              />
              <span className="font-label-sm" style={{ color: 'var(--color-outline)' }}>
                Measured against post-feed baseline mark
              </span>
            </div>

            <div className="form-group">
              <label className="form-label">Proofer Chamber Temp (°F)</label>
              <input
                type="number"
                step="0.1"
                min="60"
                max="90"
                className="form-input"
                value={chamberTemp}
                onChange={(e) => setChamberTemp(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setIsLogMicrobialOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>
                check
              </span>
              Commit Sensor Reading
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
