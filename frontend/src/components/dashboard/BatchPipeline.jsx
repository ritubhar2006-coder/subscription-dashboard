import React from 'react';
import { useBakery } from '../../context/BakeryContext';

export default function BatchPipeline({ batches: propBatches } = {}) {
  const { batches: contextBatches, logFold } = useBakery();
  const batches = propBatches || contextBatches;

  return (
    <div className="artisan-board">
      {/* Board Header & Legend */}
      <div className="board-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)', fontSize: '1.5rem' }}>
              timer
            </span>
            <h2 className="font-headline-md" style={{ color: 'var(--color-on-surface)' }}>
              Artisan Fermentation &amp; Bake Pipeline
            </h2>
          </div>
          <p className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
            Live tracking of active dough batches through autolyse, coil stretch cycles, cold fermentation, and stone hearth loading.
          </p>
        </div>

        {/* Phase Legend */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem', backgroundColor: 'var(--color-surface-container-low)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-flour-dust)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }} className="font-label-sm">
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-surface-dim)' }}></span>
            Autolyse
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }} className="font-label-sm">
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-secondary-container)' }}></span>
            Bulk &amp; Folds
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }} className="font-label-sm">
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-primary)' }}></span>
            Cold Retard
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }} className="font-label-sm">
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-tertiary)' }}></span>
            Deck Hearth
          </span>
        </div>
      </div>

      {/* Batch Rows */}
      <div className="pipeline-list">
        {batches.length === 0 ? (
          <div style={{ padding: '3rem 1.5rem', textAlign: 'center', backgroundColor: 'var(--color-surface-container-low)', borderRadius: 'var(--radius-md)', border: '1px dashed var(--color-outline-variant)' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '2.5rem', color: 'var(--color-outline)', marginBottom: '0.5rem', display: 'block' }}>
              bakery_dining
            </span>
            <h4 className="font-headline-sm" style={{ color: 'var(--color-on-surface)' }}>
              No Batches in this Stage
            </h4>
            <p className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)', marginTop: '0.25rem' }}>
              All dough lots have either progressed to the next stage or are scheduled for mixing.
            </p>
          </div>
        ) : batches.map(batch => {
          const isBulk = batch.statusType === 'bulk';
          const isRetard = batch.statusType === 'retard';

          return (
            <div key={batch.id} className="batch-row">
              {/* Batch Info Header */}
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.875rem' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: isRetard ? 'var(--color-primary)' : isBulk ? 'var(--color-secondary)' : 'var(--color-tertiary)',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      flexShrink: 0
                    }}
                    className="font-label-lg"
                  >
                    {batch.code}
                  </div>

                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
                      <h3 className="font-headline-sm" style={{ color: 'var(--color-on-surface)' }}>
                        {batch.name}
                      </h3>
                      <span className="badge badge-outline">{batch.hydration}</span>
                      <span className="badge badge-outline">{batch.grain}</span>
                      <span className={`badge ${isRetard ? 'badge-terracotta' : isBulk ? 'badge-caramel' : 'badge-sage'}`}>
                        {batch.status}
                      </span>
                    </div>
                    <p className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)', marginTop: '2px' }}>
                      {batch.description}
                    </p>
                  </div>
                </div>

                {/* Right side telemetry & quick actions */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                  <div style={{ textAlign: 'right' }}>
                    <span className="font-label-sm" style={{ color: 'var(--color-outline)', display: 'block' }}>
                      Dough Core
                    </span>
                    <span
                      className="font-metric"
                      style={{
                        fontSize: '1.25rem',
                        color: isRetard ? 'var(--color-primary)' : isBulk ? 'var(--color-secondary)' : 'var(--color-tertiary)'
                      }}
                    >
                      {batch.doughCoreTemp}
                    </span>
                  </div>

                  {/* Interactive Fold Button for active bulk batches */}
                  {isBulk && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => logFold(batch.id)}
                      title="Advance coil fold and aerate dough"
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: '1rem', color: 'var(--color-secondary)' }}>
                        front_hand
                      </span>
                      Log Coil Fold ({batch.foldsDone}/{batch.totalFolds})
                    </button>
                  )}

                  <div style={{ textAlign: 'right', borderLeft: '1px solid var(--color-flour-dust)', paddingLeft: '1rem' }}>
                    <span className="font-label-sm" style={{ color: 'var(--color-outline)', display: 'block' }}>
                      Location
                    </span>
                    <span className="font-label-sm" style={{ color: 'var(--color-on-surface)', fontWeight: 600, textTransform: 'none' }}>
                      {batch.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Multi-Stage Step Track */}
              <div style={{ position: 'relative' }}>
                <div className="stage-tracker">
                  <div style={{ color: 'var(--color-tertiary)', fontWeight: 600 }}>1. Autolyse (60m)</div>
                  <div style={{ color: isBulk ? 'var(--color-secondary)' : 'var(--color-tertiary)', fontWeight: 600 }}>
                    2. Bulk &amp; {batch.totalFolds} Folds
                  </div>
                  <div style={{ color: batch.stageNumber >= 3 ? 'var(--color-tertiary)' : 'var(--color-outline)' }}>
                    3. Bench Rest &amp; Shape
                  </div>
                  <div style={{ color: isRetard ? 'var(--color-primary)' : batch.stageNumber >= 4 ? 'var(--color-tertiary)' : 'var(--color-outline)', fontWeight: isRetard ? 700 : 400 }}>
                    4. Cold Retard (18h)
                  </div>
                  <div style={{ textAlign: 'right', color: batch.stageNumber === 5 ? 'var(--color-tertiary)' : 'var(--color-outline)', fontWeight: batch.stageNumber === 5 ? 700 : 400 }}>
                    5. Stone Deck Bake
                  </div>
                </div>

                <div className="multi-progress-bar">
                  {batch.stageProgress.map((prog, idx) => (
                    <div
                      key={idx}
                      style={{
                        width: '20%',
                        backgroundColor:
                          prog === 100
                            ? 'var(--color-tertiary)'
                            : prog > 0
                            ? isRetard
                              ? 'var(--color-primary)'
                              : 'var(--color-secondary)'
                            : 'transparent',
                        height: '100%',
                        position: 'relative',
                        overflow: 'hidden'
                      }}
                    >
                      {prog > 0 && prog < 100 && (
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'rgba(255, 255, 255, 0.25)'
                          }}
                          className="animate-pulse"
                        />
                      )}
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem', color: 'var(--color-on-surface-variant)' }} className="font-label-sm">
                  <span>Started: {batch.started}</span>
                  <span style={{ color: isRetard ? 'var(--color-primary)' : 'var(--color-secondary)', fontWeight: 600, textTransform: 'none' }}>
                    {batch.stageDetail}
                  </span>
                  <span>Est. Hearth Exit: {batch.estHearthExit}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
