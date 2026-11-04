import React from 'react';
import { useBakery } from '../../context/BakeryContext';

export default function Header() {
  const { setSidebarOpen, addToast } = useBakery();

  return (
    <header className="app-header">
      {/* Left side info */}
      <div className="header-left">
        {/* Mobile menu trigger */}
        <button
          type="button"
          className="btn-icon mobile-menu-btn"
          onClick={() => setSidebarOpen(prev => !prev)}
          id="mobile-menu-btn"
          aria-label="Toggle navigation menu"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>

        <div className="hearth-badge">
          <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)', fontSize: '1rem' }}>
            local_fire_department
          </span>
          <span>Morning Bake Cycle #2 • Hearth at 475°F</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-on-surface-variant)' }} className="font-label-md">
          <span className="material-symbols-outlined" style={{ fontSize: '1rem', color: 'var(--color-outline)' }}>
            calendar_today
          </span>
          <span>Friday Bake &amp; Dispatch • Nov 15</span>
        </div>
      </div>

      {/* Right side stats & profile */}
      <div className="header-right">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', paddingRight: '1rem', borderRight: '1px solid rgba(221, 193, 183, 0.5)' }}>
          <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column' }}>
            <span className="font-label-sm" style={{ color: 'var(--color-outline)' }}>Active Proofing</span>
            <span className="font-label-lg" style={{ color: 'var(--color-primary)' }}>48 Bannetons</span>
          </div>

          <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column' }}>
            <span className="font-label-sm" style={{ color: 'var(--color-outline)' }}>Today's Crates</span>
            <span className="font-label-lg" style={{ color: 'var(--color-secondary)' }}>124 Batches</span>
          </div>
        </div>

        {/* Notifications Alert */}
        <button
          type="button"
          className="btn-icon"
          style={{ position: 'relative' }}
          onClick={() => addToast('Bakehouse Alert: Deck oven 2 at target stone temperature (475°F).', 'info')}
          aria-label="View notifications"
        >
          <span className="material-symbols-outlined">notifications</span>
          <span
            style={{
              position: 'absolute',
              top: '6px',
              right: '6px',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-primary)'
            }}
          />
        </button>

        {/* Master Baker Profile */}
        <div className="baker-profile">
          <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'right' }}>
            <span className="font-label-md" style={{ fontWeight: 600, color: 'var(--color-on-surface)' }}>
              Julien Vance
            </span>
            <span className="font-label-sm" style={{ color: 'var(--color-outline)', textTransform: 'none' }}>
              Master Baker
            </span>
          </div>
          <img
            src="/assets/baker-portrait.png"
            alt="Master Baker Julien Vance"
            className="baker-avatar"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=120&q=80';
            }}
          />
        </div>
      </div>
    </header>
  );
}
