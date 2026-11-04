import React from 'react';
import { useBakery } from '../../context/BakeryContext';

export default function SubscriptionsView() {
  const { subscriptions, notes, addToast } = useBakery();

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div className="artisan-banner">
        <div>
          <span className="font-label-sm" style={{ color: 'var(--color-outline)' }}>
            Community Grain Alliance
          </span>
          <h1 className="font-headline-md" style={{ color: 'var(--color-on-surface)', marginTop: '0.25rem' }}>
            Crumb Club Member Subscriptions
          </h1>
          <p className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
            1,240 weekly club members across Hudson, Beacon, and Catskill valley delivery zones.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => addToast('Member roster sync complete with Stripe billing portal.', 'info')}
        >
          <span className="material-symbols-outlined">sync</span>
          Sync Membership Billing
        </button>
      </div>

      {/* Subscription Tier Cards */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className="font-label-sm" style={{ color: 'var(--color-outline)' }}>Hearth Weekly</span>
            <span className="badge badge-terracotta">540 Members</span>
          </div>
          <div className="font-headline-sm" style={{ marginTop: '0.5rem', color: 'var(--color-on-surface)' }}>
            2 Fresh Hearth Boules / Week
          </div>
          <p className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)', marginTop: '0.25rem' }}>
            Country Blonde Batard &amp; Baker&rsquo;s rotation loaf delivered every Friday morning.
          </p>
        </div>

        <div className="metric-card">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className="font-label-sm" style={{ color: 'var(--color-outline)' }}>Heritage Fortnightly</span>
            <span className="badge badge-caramel">420 Members</span>
          </div>
          <div className="font-headline-sm" style={{ marginTop: '0.5rem', color: 'var(--color-on-surface)' }}>
            1 Large Miche Every 2 Weeks
          </div>
          <p className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)', marginTop: '0.25rem' }}>
            Stoneground 100% whole grain Red Fife or Dark Rye Miche (1.2 kg).
          </p>
        </div>

        <div className="metric-card">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className="font-label-sm" style={{ color: 'var(--color-outline)' }}>Baker’s Specialty</span>
            <span className="badge badge-sage">280 Members</span>
          </div>
          <div className="font-headline-sm" style={{ marginTop: '0.5rem', color: 'var(--color-on-surface)' }}>
            Artisan Loaf + Pan Focaccia
          </div>
          <p className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)', marginTop: '0.25rem' }}>
            Includes seasonal inclusions like Castelvetrano olives, toasted seeds, and rosemary.
          </p>
        </div>
      </div>

      {/* Member Roster Table */}
      <div className="artisan-board">
        <div className="board-header">
          <h3 className="font-headline-sm" style={{ color: 'var(--color-on-surface)' }}>
            Upcoming Member Drop Schedule
          </h3>
          <span className="badge badge-outline">Active Roster</span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--color-surface-container-low)', textAlign: 'left', borderBottom: '2px solid var(--color-flour-dust)' }}>
                <th style={{ padding: '0.75rem 1rem' }} className="font-label-sm">Member ID</th>
                <th style={{ padding: '0.75rem 1rem' }} className="font-label-sm">Subscriber Name</th>
                <th style={{ padding: '0.75rem 1rem' }} className="font-label-sm">Tier</th>
                <th style={{ padding: '0.75rem 1rem' }} className="font-label-sm">Weekly Allocation</th>
                <th style={{ padding: '0.75rem 1rem' }} className="font-label-sm">Next Fulfillment</th>
                <th style={{ padding: '0.75rem 1rem' }} className="font-label-sm">Status</th>
              </tr>
            </thead>
            <tbody>
              {subscriptions.map(sub => (
                <tr key={sub.id} style={{ borderBottom: '1px solid var(--color-flour-dust)' }}>
                  <td style={{ padding: '0.75rem 1rem', fontFamily: 'var(--font-mono)' }}>{sub.id}</td>
                  <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>{sub.name}</td>
                  <td style={{ padding: '0.75rem 1rem' }}>{sub.tier}</td>
                  <td style={{ padding: '0.75rem 1rem' }}>{sub.loaves}</td>
                  <td style={{ padding: '0.75rem 1rem' }}>{sub.nextDrop}</td>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <span className={`badge ${sub.status === 'Active' ? 'badge-sage' : 'badge-outline'}`}>
                      {sub.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Member Dispatch Instructions */}
        <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--color-flour-dust)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '1.1rem', color: 'var(--color-primary)' }}>
              contact_support
            </span>
            <span className="font-label-sm" style={{ color: 'var(--color-outline)' }}>
              Member Doorstep &amp; Fulfillment Instructions
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem' }}>
            {notes.map(item => (
              <div
                key={item.id}
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--color-surface-container-low)',
                  border: '1px solid var(--color-flour-dust)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.5rem'
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '1rem', color: 'var(--color-tertiary)', marginTop: '2px' }}>
                  check_circle
                </span>
                <span className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
                  <strong>{item.stop}:</strong> &ldquo;{item.note}&rdquo;
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
