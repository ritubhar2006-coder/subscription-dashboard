import React from 'react';
import { useBakery } from '../../context/BakeryContext';

export default function RouteLogistics() {
  const { routes, advanceRoute, notes } = useBakery();

  const totalLoaves = routes.reduce((acc, r) => acc + r.loaves, 0);

  return (
    <div className="artisan-board" style={{ height: '100%', marginBottom: 0 }}>
      {/* Header */}
      <div className="board-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="material-symbols-outlined" style={{ color: 'var(--color-secondary)', fontSize: '1.5rem' }}>
              electric_car
            </span>
            <h2 className="font-headline-md" style={{ color: 'var(--color-on-surface)' }}>
              Crumb Club Drop Routes
            </h2>
          </div>
          <p className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
            Neighborhood Delivery Vans &amp; Drop Portals
          </p>
        </div>
        <span className="badge badge-caramel">
          Today: {totalLoaves} Loaves
        </span>
      </div>

      {/* Routes List */}
      <div style={{ marginBottom: '1.5rem' }}>
        {routes.map(route => {
          const isComplete = route.percent >= 100;
          return (
            <div key={route.id} className="route-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      backgroundColor: route.id === 'A' ? 'var(--color-tertiary)' : route.id === 'B' ? 'var(--color-secondary)' : 'var(--color-outline)',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.75rem',
                      fontWeight: 700
                    }}
                    className="font-label-sm"
                  >
                    {route.id}
                  </span>
                  <h4 className="font-headline-sm" style={{ fontSize: '1rem', color: 'var(--color-on-surface)' }}>
                    {route.name}
                  </h4>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className={`badge ${route.badgeClass}`}>
                    {route.percent}% Complete
                  </span>
                  {!isComplete && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ padding: '0.25rem 0.5rem', fontSize: '0.6875rem' }}
                      onClick={() => advanceRoute(route.id)}
                      title="Advance vehicle to next stop"
                    >
                      + Stop
                    </button>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--color-on-surface-variant)' }} className="font-label-sm">
                <span>{route.van} • Driver: {route.driver}</span>
                <span>{route.loaves} Loaves ({route.stops} Stops)</span>
              </div>

              <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--color-surface-container)', borderRadius: 'var(--radius-full)', overflow: 'hidden', marginBottom: '0.65rem' }}>
                <div
                  style={{
                    width: `${route.percent}%`,
                    height: '100%',
                    backgroundColor: route.id === 'A' ? 'var(--color-tertiary)' : route.id === 'B' ? 'var(--color-secondary-container)' : 'var(--color-primary)',
                    borderRadius: 'var(--radius-full)',
                    transition: 'width 0.4s ease'
                  }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--color-surface-container-lowest)', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-flour-dust)' }} className="font-body-sm">
                <span className="material-symbols-outlined" style={{ fontSize: '1rem', color: route.id === 'A' ? 'var(--color-tertiary)' : route.id === 'B' ? 'var(--color-secondary)' : 'var(--color-primary)' }}>
                  {route.id === 'A' ? 'check_circle' : route.id === 'B' ? 'navigation' : 'inventory'}
                </span>
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {route.currentLocation}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Member Bread Preferences Mix */}
      <h4 className="font-headline-sm" style={{ color: 'var(--color-on-surface)', marginBottom: '0.75rem' }}>
        Subscription Selection Mix
      </h4>
      <div style={{ padding: '1rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-surface-container-high)', border: '1px solid var(--color-flour-dust)', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }} className="font-label-sm">
          <span>65% Classic Country</span>
          <span>20% Dark Rye</span>
          <span>15% Baker's Choice</span>
        </div>

        <div style={{ width: '100%', height: '10px', borderRadius: 'var(--radius-full)', overflow: 'hidden', display: 'flex', gap: '2px' }}>
          <div style={{ width: '65%', height: '100%', backgroundColor: 'var(--color-primary)' }}></div>
          <div style={{ width: '20%', height: '100%', backgroundColor: 'var(--color-secondary)' }}></div>
          <div style={{ width: '15%', height: '100%', backgroundColor: 'var(--color-tertiary)' }}></div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.75rem', color: 'var(--color-on-surface-variant)' }} className="font-body-sm">
          <span>Baker's Rotation This Week:</span>
          <strong style={{ color: 'var(--color-on-surface)', fontWeight: 600 }}>Toasted Pecan &amp; Cranberry Batard</strong>
        </div>
      </div>

      {/* Special Member Delivery Notes */}
      <div style={{ borderTop: '1px solid var(--color-flour-dust)', paddingTop: '1rem' }}>
        <span className="font-label-sm" style={{ color: 'var(--color-outline)', display: 'block', marginBottom: '0.5rem' }}>
          Live Member Dispatch Notes
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {notes.map(item => (
            <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-on-surface-variant)' }} className="font-body-sm">
              <span className="material-symbols-outlined" style={{ fontSize: '1rem', color: 'var(--color-primary)', flexShrink: 0 }}>
                chat_bubble_outline
              </span>
              <span><strong>{item.stop}:</strong> &ldquo;{item.note}&rdquo;</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
