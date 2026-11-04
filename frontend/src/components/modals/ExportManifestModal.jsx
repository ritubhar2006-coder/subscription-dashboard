import React from 'react';
import { useBakery } from '../../context/BakeryContext';

export default function ExportManifestModal() {
  const { isExportManifestOpen, setIsExportManifestOpen, batches, routes, addToast } = useBakery();

  if (!isExportManifestOpen) return null;

  const handlePrint = () => {
    addToast('Printing bake manifest and packaging manifests...', 'info');
    window.print();
  };

  return (
    <div className="modal-backdrop" onClick={() => setIsExportManifestOpen(false)}>
      <div className="modal-card modal-card-lg" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)' }}>
              receipt_long
            </span>
            <h3 className="font-headline-sm" style={{ color: 'var(--color-on-surface)' }}>
              Daily Bake Manifest &amp; Delivery Dispatch Sheet
            </h3>
          </div>
          <button
            type="button"
            className="btn-icon"
            onClick={() => setIsExportManifestOpen(false)}
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="modal-body">
          <div className="manifest-preview">
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid var(--color-flour-dust)', paddingBottom: '0.75rem' }}>
              <div>
                <h2 className="font-headline-sm" style={{ color: 'var(--color-primary)' }}>
                  Levain &amp; Crumb • Hudson Valley Hearth No. 4
                </h2>
                <span className="font-label-sm" style={{ color: 'var(--color-outline)' }}>
                  Hearth Bake Manifest — Friday Cycle #2
                </span>
              </div>
              <div style={{ textAlign: 'right' }} className="font-label-sm">
                <span>Date: Nov 15, 2026</span>
                <span style={{ display: 'block', color: 'var(--color-tertiary)', fontWeight: 700 }}>
                  Approved by: Master Baker Julien Vance
                </span>
              </div>
            </div>

            <h4 className="font-label-lg" style={{ marginTop: '1rem', color: 'var(--color-on-surface)' }}>
              1. Active Hearth Batches
            </h4>
            <table className="manifest-table">
              <thead>
                <tr>
                  <th>Batch</th>
                  <th>Variety</th>
                  <th>Hydration</th>
                  <th>Core Temp</th>
                  <th>Stage / Hearth Location</th>
                </tr>
              </thead>
              <tbody>
                {batches.map(b => (
                  <tr key={b.id}>
                    <td style={{ fontWeight: 700, fontFamily: 'var(--font-mono)' }}>{b.code}</td>
                    <td>{b.name}</td>
                    <td>{b.hydration}</td>
                    <td>{b.doughCoreTemp}</td>
                    <td>{b.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h4 className="font-label-lg" style={{ marginTop: '1.5rem', color: 'var(--color-on-surface)' }}>
              2. Electric Delivery Fleet Van Load Plan
            </h4>
            <table className="manifest-table">
              <thead>
                <tr>
                  <th>Route</th>
                  <th>Zone</th>
                  <th>Driver</th>
                  <th>Allocation</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {routes.map(r => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 700, fontFamily: 'var(--font-mono)' }}>Route {r.id}</td>
                    <td>{r.name}</td>
                    <td>{r.driver} ({r.van})</td>
                    <td>{r.loaves} Loaves / {r.stops} Stops</td>
                    <td>{r.status} ({r.percent}%)</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setIsExportManifestOpen(false)}
          >
            Close
          </button>
          <button type="button" className="btn btn-primary" onClick={handlePrint}>
            <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>
              print
            </span>
            Print / Export Manifest PDF
          </button>
        </div>
      </div>
    </div>
  );
}
