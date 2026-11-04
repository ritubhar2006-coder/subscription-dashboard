import React from 'react';
import { useBakery } from '../../context/BakeryContext';

export default function StarterHealthHub() {
  const { starterData, setIsLogMicrobialOpen, addToast } = useBakery();

  return (
    <div className="artisan-board" style={{ height: '100%', marginBottom: 0 }}>
      {/* Header */}
      <div className="board-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)', fontSize: '1.5rem' }}>
              science
            </span>
            <h2 className="font-headline-md" style={{ color: 'var(--color-on-surface)' }}>
              {starterData.name}
            </h2>
          </div>
          <p className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
            {starterData.origin}
          </p>
        </div>
        <span className="badge badge-sage">
          Microbiome Balanced
        </span>
      </div>

      {/* Sensor Metrics Matrix */}
      <div className="starter-sensors-grid">
        {/* Sensor 1: Acidity pH */}
        <div className="sensor-box">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span className="font-label-sm" style={{ color: 'var(--color-outline)' }}>Acidity pH</span>
            <span className="material-symbols-outlined" style={{ color: 'var(--color-tertiary)', fontSize: '1.25rem' }}>water_drop</span>
          </div>
          <div className="font-display" style={{ fontSize: '2rem', color: 'var(--color-on-surface)' }}>
            {starterData.ph}
          </div>
          <div style={{ marginTop: '0.5rem', color: 'var(--color-on-surface-variant)', display: 'flex', alignItems: 'center', gap: '0.375rem' }} className="font-label-sm">
            <span style={{ color: 'var(--color-tertiary)' }}>●</span> Optimal lactic/acetic ratio
          </div>
        </div>

        {/* Sensor 2: Volumetric Expansion */}
        <div className="sensor-box">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span className="font-label-sm" style={{ color: 'var(--color-outline)' }}>Rise Multiplier</span>
            <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)', fontSize: '1.25rem' }}>trending_up</span>
          </div>
          <div className="font-display" style={{ fontSize: '2rem', color: 'var(--color-primary)' }}>
            {starterData.riseMultiplier}x
          </div>
          <div style={{ marginTop: '0.5rem', color: 'var(--color-on-surface-variant)', display: 'flex', alignItems: 'center', gap: '0.375rem' }} className="font-label-sm">
            <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>At Dome Peak</span> (Holding)
          </div>
        </div>

        {/* Sensor 3: Chamber Temp */}
        <div className="sensor-box">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span className="font-label-sm" style={{ color: 'var(--color-outline)' }}>Chamber Temp</span>
            <span className="material-symbols-outlined" style={{ color: 'var(--color-secondary)', fontSize: '1.25rem' }}>thermostat</span>
          </div>
          <div className="font-display" style={{ fontSize: '2rem', color: 'var(--color-on-surface)' }}>
            {starterData.chamberTemp}°F
          </div>
          <div style={{ marginTop: '0.5rem', color: 'var(--color-on-surface-variant)', display: 'flex', alignItems: 'center', gap: '0.375rem' }} className="font-label-sm">
            <span>RH: {starterData.ambientRh}% ambient</span>
          </div>
        </div>
      </div>

      {/* SVG Rise Curve Trajectory */}
      <div className="sparkline-box">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }} className="font-label-sm">
          <span style={{ color: 'var(--color-outline)' }}>12-Hour Expansion &amp; CO2 Release Trajectory</span>
          <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{starterData.ratio}</span>
        </div>

        <div style={{ width: '100%', height: '120px', position: 'relative' }}>
          <svg style={{ width: '100%', height: '100%', color: 'var(--color-primary)' }} viewBox="0 0 500 120" preserveAspectRatio="none" fill="none">
            {/* Grid lines */}
            <line x1="0" y1="30" x2="500" y2="30" stroke="currentColor" strokeDasharray="4 4" strokeOpacity="0.12" />
            <line x1="0" y1="70" x2="500" y2="70" stroke="currentColor" strokeDasharray="4 4" strokeOpacity="0.12" />
            <line x1="0" y1="100" x2="500" y2="100" stroke="currentColor" strokeDasharray="4 4" strokeOpacity="0.12" />

            {/* Gradient fill */}
            <path
              d="M0,110 Q80,105 140,85 T260,40 T370,18 L440,15 L500,22 L500,120 L0,120 Z"
              fill="currentColor"
              fillOpacity="0.1"
            />
            {/* Trend line */}
            <path
              d="M0,110 Q80,105 140,85 T260,40 T370,18 L440,15 L500,22"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Peak indicator */}
            <circle cx="440" cy="15" r="5" fill="var(--color-primary)" />
            <circle cx="440" cy="15" r="9" stroke="var(--color-primary)" strokeWidth="1.5" strokeOpacity="0.4" />
          </svg>

          <div
            style={{
              position: 'absolute',
              top: '4px',
              right: '35px',
              backgroundColor: 'var(--color-surface-container-lowest)',
              padding: '0.2rem 0.6rem',
              borderRadius: 'var(--radius-sm)',
              boxShadow: 'var(--shadow-subtle)',
              color: 'var(--color-primary)',
              fontWeight: 700
            }}
            className="font-label-sm"
          >
            Peak: {starterData.riseMultiplier}x (Now)
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', color: 'var(--color-outline)' }} className="font-label-sm">
          <span>04:00 AM (Feeding)</span>
          <span>06:30 AM (Double)</span>
          <span>08:45 AM (Triple)</span>
          <span>11:30 AM (Peak Holding)</span>
          <span>16:00 PM (Projected Fall)</span>
        </div>
      </div>

      {/* Offshoot Levain Builds */}
      <h4 className="font-headline-sm" style={{ color: 'var(--color-on-surface)', marginBottom: '0.75rem' }}>
        Offshoot Levain Builds (Today's Mixes)
      </h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
        {starterData.offshoots.map(item => (
          <div
            key={item.id}
            style={{
              padding: '0.85rem 1rem',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--color-surface-container-high)',
              border: '1px solid var(--color-flour-dust)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-tertiary)', flexShrink: 0 }}></span>
              <div>
                <span className="font-label-lg" style={{ color: 'var(--color-on-surface)', display: 'block' }}>
                  {item.name}
                </span>
                <span className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
                  {item.detail}
                </span>
              </div>
            </div>

            <div style={{ textAlign: 'right' }} className="font-label-sm">
              <span style={{ color: 'var(--color-tertiary)', fontWeight: 700, display: 'block' }}>
                {item.vitality}
              </span>
              <span style={{ color: 'var(--color-outline)' }}>{item.eta}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Action Buttons */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', borderTop: '1px solid var(--color-flour-dust)', paddingTop: '1rem' }}>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setIsLogMicrobialOpen(true)}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '1.1rem', color: 'var(--color-primary)' }}>edit_note</span>
          Log Microbial Reading
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => addToast('Humidity chamber set to 82% RH constant relative proofer level.', 'info')}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '1.1rem', color: 'var(--color-secondary)' }}>tune</span>
          Calibrate Chamber
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => addToast('Culture backup sample cryo-logged for Eleanor lineage repository.', 'success')}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '1.1rem', color: 'var(--color-tertiary)' }}>ac_unit</span>
          Backup Culture
        </button>
      </div>
    </div>
  );
}
