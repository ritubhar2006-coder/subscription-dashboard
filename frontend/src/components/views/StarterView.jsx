import React, { useState } from 'react';
import StarterHealthHub from '../dashboard/StarterHealthHub';
import { useBakery } from '../../context/BakeryContext';

export default function StarterView() {
  const { addToast } = useBakery();
  // Mini interactive Baker's percentage hydration calculator
  const [flourGrams, setFlourGrams] = useState(1000);
  const [hydrationPercent, setHydrationPercent] = useState(78);
  const [levainPercent, setLevainPercent] = useState(20);
  const [saltPercent, setSaltPercent] = useState(2);

  const waterGrams = Math.round((flourGrams * hydrationPercent) / 100);
  const levainGrams = Math.round((flourGrams * levainPercent) / 100);
  const saltGrams = Math.round((flourGrams * saltPercent) / 100);
  const totalDoughGrams = flourGrams + waterGrams + levainGrams + saltGrams;

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div className="artisan-banner">
        <div>
          <span className="font-label-sm" style={{ color: 'var(--color-outline)' }}>
            Microbiology &amp; Culture Lineage
          </span>
          <h1 className="font-headline-md" style={{ color: 'var(--color-on-surface)', marginTop: '0.25rem' }}>
            Wild Yeast Culture 'Eleanor' &amp; Levain Builds
          </h1>
          <p className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
            Continuous microbial monitoring, pH lactic/acetic ratio balance, and real-time dough formula calculations.
          </p>
        </div>
      </div>

      <div className="dashboard-grid-dual">
        <StarterHealthHub />

        {/* Baker's Percentage & Hydration Formula Card */}
        <div className="artisan-board" style={{ marginBottom: 0 }}>
          <div className="board-header">
            <div>
              <h3 className="font-headline-sm" style={{ color: 'var(--color-on-surface)' }}>
                Baker&rsquo;s Formula Calculator
              </h3>
              <p className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
                Hydration &amp; inoculant calculations based on total flour weight
              </p>
            </div>
            <span className="badge badge-terracotta">{hydrationPercent}% Hydration</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
            <div className="form-group">
              <label className="form-label">Total Flour Weight (g)</label>
              <input
                type="number"
                className="form-input"
                value={flourGrams}
                onChange={(e) => setFlourGrams(Number(e.target.value))}
                min="100"
                step="50"
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Hydration ({hydrationPercent}%)</label>
                <input
                  type="range"
                  min="65"
                  max="90"
                  value={hydrationPercent}
                  onChange={(e) => setHydrationPercent(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--color-primary)' }}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Levain ({levainPercent}%)</label>
                <input
                  type="range"
                  min="10"
                  max="30"
                  value={levainPercent}
                  onChange={(e) => setLevainPercent(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--color-secondary)' }}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Salt ({saltPercent}%)</label>
                <input
                  type="range"
                  min="1.5"
                  max="3.0"
                  step="0.1"
                  value={saltPercent}
                  onChange={(e) => setSaltPercent(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--color-tertiary)' }}
                />
              </div>
            </div>
          </div>

          {/* Formula Breakdown Table */}
          <div style={{ backgroundColor: 'var(--color-surface-container-low)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-flour-dust)', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.35rem 0', borderBottom: '1px solid var(--color-flour-dust)' }}>
              <span>Total Flour (100%)</span>
              <strong>{flourGrams} g</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.35rem 0', borderBottom: '1px solid var(--color-flour-dust)' }}>
              <span>Water ({hydrationPercent}%)</span>
              <strong style={{ color: 'var(--color-primary)' }}>{waterGrams} g</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.35rem 0', borderBottom: '1px solid var(--color-flour-dust)' }}>
              <span>Eleanor Levain ({levainPercent}%)</span>
              <strong style={{ color: 'var(--color-secondary)' }}>{levainGrams} g</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.35rem 0', borderBottom: '1px solid var(--color-flour-dust)' }}>
              <span>Sea Salt ({saltPercent}%)</span>
              <strong>{saltGrams} g</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0 0', fontWeight: 700, color: 'var(--color-tertiary)' }} className="font-label-lg">
              <span>Total Dough Mass</span>
              <span>{totalDoughGrams} g (~{Math.round(totalDoughGrams / 850)} Loaves)</span>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={() => addToast(`Formula preset (${hydrationPercent}% Hydration) saved to mixer terminal!`, 'success')}
          >
            Push Formula to Mixer Scale
          </button>
        </div>
      </div>
    </div>
  );
}
