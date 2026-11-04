import React from 'react';
import { useBakery } from '../../context/BakeryContext';

export default function MetricsMatrix() {
  const { starterData, batches, routes } = useBakery();

  // Dynamically calculate delivered and en route totals
  const totalLoaves = routes.reduce((acc, r) => acc + r.loaves, 0);
  const deliveredLoaves = Math.round(routes.reduce((acc, r) => acc + (r.loaves * (r.percent / 100)), 0));
  const enRouteLoaves = totalLoaves - deliveredLoaves;

  return (
    <div className="metrics-grid">
      {/* Card 1: Starter Health Index */}
      <div className="metric-card">
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div>
            <span className="font-label-sm" style={{ color: 'var(--color-outline)', display: 'block' }}>
              Starter Health Index
            </span>
            <span className="font-display" style={{ color: 'var(--color-on-surface)' }}>
              {starterData.healthIndex}%
            </span>
          </div>
          <span className="badge badge-sage">
            {starterData.status}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--color-surface-container)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
            <div style={{ width: `${starterData.healthIndex}%`, height: '100%', backgroundColor: 'var(--color-tertiary)', borderRadius: 'var(--radius-full)', transition: 'width 0.7s ease' }}></div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-on-surface-variant)' }} className="font-label-sm">
            <span>pH {starterData.ph} (Lactic/Acetic)</span>
            <span style={{ color: 'var(--color-tertiary)', fontWeight: 600 }}>{starterData.riseMultiplier}x Rise</span>
          </div>
        </div>

        <div className="metric-card-footer">
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '0.875rem', color: 'var(--color-primary)' }}>schedule</span>
            {starterData.fedAgo}
          </span>
          <span>Temp: {starterData.chamberTemp}°F</span>
        </div>
      </div>

      {/* Card 2: Fermentation Batches */}
      <div className="metric-card">
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div>
            <span className="font-label-sm" style={{ color: 'var(--color-outline)', display: 'block' }}>
              Fermentation Batches
            </span>
            <span className="font-display" style={{ color: 'var(--color-primary)' }}>
              {batches.length}{' '}
              <span className="font-headline-sm" style={{ color: 'var(--color-on-surface-variant)', fontWeight: 400 }}>
                Active
              </span>
            </span>
          </div>
          <div style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-primary-fixed)', color: 'var(--color-primary)', display: 'flex' }}>
            <span className="material-symbols-outlined">bubble_chart</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
          <span className="badge badge-caramel">4 Cold Retard (38°F)</span>
          <span className="badge badge-outline">2 Bulk (78°F)</span>
        </div>

        <div className="metric-card-footer">
          <span>Banneton Total: 284 Loaves</span>
          <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>On Pace</span>
        </div>
      </div>

      {/* Card 3: Subscription Dispatches */}
      <div className="metric-card">
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div>
            <span className="font-label-sm" style={{ color: 'var(--color-outline)', display: 'block' }}>
              Subscriber Crumb Club
            </span>
            <span className="font-display" style={{ color: 'var(--color-secondary)' }}>
              {totalLoaves}{' '}
              <span className="font-headline-sm" style={{ color: 'var(--color-on-surface-variant)', fontWeight: 400 }}>
                Loaves
              </span>
            </span>
          </div>
          <div style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-secondary-fixed)', color: 'var(--color-secondary)', display: 'flex' }}>
            <span className="material-symbols-outlined">local_shipping</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }} className="font-label-sm">
            <span style={{ color: 'var(--color-on-surface-variant)' }}>{deliveredLoaves} Delivered</span>
            <span style={{ color: 'var(--color-secondary)', fontWeight: 600 }}>{enRouteLoaves} En Route</span>
          </div>
          <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--color-surface-container)', borderRadius: 'var(--radius-full)', overflow: 'hidden', display: 'flex' }}>
            <div style={{ width: `${Math.round((deliveredLoaves / totalLoaves) * 100)}%`, height: '100%', backgroundColor: 'var(--color-tertiary)' }}></div>
            <div style={{ width: `${Math.round((enRouteLoaves / totalLoaves) * 100)}%`, height: '100%', backgroundColor: 'var(--color-secondary-container)' }}></div>
          </div>
        </div>

        <div className="metric-card-footer">
          <span>3 Electric Vans Deployed</span>
          <span style={{ color: 'var(--color-tertiary)', fontWeight: 600 }}>0 Delays</span>
        </div>
      </div>

      {/* Card 4: Crust Quality & Retention */}
      <div className="metric-card">
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div>
            <span className="font-label-sm" style={{ color: 'var(--color-outline)', display: 'block' }}>
              Crust Guarantee
            </span>
            <span className="font-display" style={{ color: 'var(--color-on-surface)' }}>
              99.4%
            </span>
          </div>
          <div style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-surface-container-high)', color: 'var(--color-tertiary)', display: 'flex' }}>
            <span className="material-symbols-outlined">verified</span>
          </div>
        </div>

        <p className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
          1,240 weekly club members across Hudson, Beacon &amp; Catskill valleys.
        </p>

        <div className="metric-card-footer">
          <span>Fulfillment Cycle: Fri–Sun</span>
          <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>+14 New Signups</span>
        </div>
      </div>
    </div>
  );
}
