import React, { useState, useEffect } from 'react';
import { BakeryContext } from './BakeryContext';
import { initialBatches, initialStarterData, initialRoutes, initialGrains, memberNotes, initialSubscriptions } from '../data/initialBakeryData';
import { api } from '../services/api';

export function BakeryProvider({ children }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [batches, setBatches] = useState(initialBatches);
  const [starterData, setStarterData] = useState(initialStarterData);
  const [routes, setRoutes] = useState(initialRoutes);
  const [grains, setGrains] = useState(initialGrains);
  const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
  const [notes, setNotes] = useState(memberNotes);
  const [isBackendConnected, setIsBackendConnected] = useState(false);

  // Modals state
  const [isQueueBatchOpen, setIsQueueBatchOpen] = useState(false);
  const [isExportManifestOpen, setIsExportManifestOpen] = useState(false);
  const [isLogMicrobialOpen, setIsLogMicrobialOpen] = useState(false);

  // Toast notifications
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Sync initial state from backend on mount
  useEffect(() => {
    async function loadData() {
      try {
        const [fetchedBatches, fetchedStarter, fetchedRoutes, fetchedGrains, fetchedSubs, fetchedNotes] = await Promise.all([
          api.getBatches().catch((err) => { console.warn('Could not fetch batches:', err.message); return null; }),
          api.getStarter().catch((err) => { console.warn('Could not fetch starter:', err.message); return null; }),
          api.getRoutes().catch((err) => { console.warn('Could not fetch routes:', err.message); return null; }),
          api.getGrains().catch((err) => { console.warn('Could not fetch grains:', err.message); return null; }),
          api.getSubscriptions().catch((err) => { console.warn('Could not fetch subscriptions:', err.message); return null; }),
          api.getNotes().catch((err) => { console.warn('Could not fetch notes:', err.message); return null; })
        ]);

        if (fetchedBatches) setBatches(fetchedBatches);
        if (fetchedStarter) setStarterData(fetchedStarter);
        if (fetchedRoutes) setRoutes(fetchedRoutes);
        if (fetchedGrains) setGrains(fetchedGrains);
        if (fetchedSubs) setSubscriptions(fetchedSubs);
        if (fetchedNotes) setNotes(fetchedNotes);

        if (fetchedBatches || fetchedStarter) {
          setIsBackendConnected(true);
          console.log('🥖 Connected to Levain & Crumb Backend REST API');
        }
      } catch (err) {
        console.warn('Backend currently offline, using local state store:', err.message);
      }
    }
    loadData();
  }, []);

  // Actions wired to backend
  const logFold = async (batchId) => {
    try {
      const updated = await api.logFold(batchId);
      setBatches(prev => prev.map(b => (b.id === batchId ? updated : b)));
      addToast(`Coil fold recorded for batch #${batchId}!`, 'success');
    } catch (err) {
      console.warn(`Falling back to local state for logFold #${batchId}:`, err.message);
      setBatches(prev =>
        prev.map(b => {
          if (b.id === batchId) {
            const newFolds = Math.min(b.totalFolds, b.foldsDone + 1);
            const isComplete = newFolds >= b.totalFolds;
            return {
              ...b,
              foldsDone: newFolds,
              status: isComplete ? 'Bulk Ferment Complete • Ready to Shape' : `Bulk Ferment • Fold #${newFolds} of ${b.totalFolds}`,
              stageDetail: isComplete ? 'Gluten matrix fully tensioned. Pre-shape scheduled.' : `Fold #${newFolds} logged. Next fold in 30 mins.`
            };
          }
          return b;
        })
      );
      addToast(`Coil fold recorded for batch #${batchId}! (Local)`, 'success');
    }
  };

  const queueBatch = async (batchForm) => {
    try {
      const created = await api.createBatch(batchForm);
      setBatches(prev => [created, ...prev]);
      setIsQueueBatchOpen(false);
      addToast(`Batch #${created.id} (${created.name}) saved to database!`, 'success');
    } catch (err) {
      console.warn('Falling back to local state for queueBatch:', err.message);
      const newId = batches.length > 0 ? Math.max(...batches.map(b => b.id)) + 1 : 416;
      const newBatch = {
        id: newId,
        code: `#${newId}`,
        name: batchForm.name || 'Artisan Country Boule',
        hydration: `${batchForm.hydration || 78}% Hydration`,
        grain: batchForm.grain || 'Organic Red Fife & Stoneground White',
        status: 'Autolyse Initiated (Stage 1)',
        statusType: 'autolyse',
        description: `${batchForm.boules || 60} Boules • Fresh Mix Inoculated`,
        doughCoreTemp: `${batchForm.coreTemp || 76.5}°F`,
        location: batchForm.location || 'Proofer Station 3',
        stageNumber: 1,
        stageName: 'Autolyse (60m)',
        progressPercent: 15,
        stageProgress: [20, 0, 0, 0, 0],
        started: 'Just now',
        stageDetail: 'Flour and water resting. Levain incorporation queued.',
        estHearthExit: 'Tomorrow 08:00 AM',
        foldsDone: 0,
        totalFolds: 4
      };
      setBatches(prev => [newBatch, ...prev]);
      setIsQueueBatchOpen(false);
      addToast(`Batch #${newId} (${newBatch.name}) added!`, 'success');
    }
  };

  const logMicrobialReading = async ({ ph, riseMultiplier, chamberTemp }) => {
    try {
      const updated = await api.logMicrobialReading({ ph, riseMultiplier, chamberTemp });
      setStarterData(updated);
      setIsLogMicrobialOpen(false);
      addToast('Microbial sensor reading saved to database!', 'success');
    } catch (err) {
      console.warn('Falling back to local state for logMicrobialReading:', err.message);
      setStarterData(prev => ({
        ...prev,
        ph: ph ? parseFloat(ph) : prev.ph,
        riseMultiplier: riseMultiplier ? parseFloat(riseMultiplier) : prev.riseMultiplier,
        chamberTemp: chamberTemp ? parseFloat(chamberTemp) : prev.chamberTemp,
        fedAgo: 'Reading verified just now'
      }));
      setIsLogMicrobialOpen(false);
      addToast('Microbial sensor reading updated (Local)!', 'success');
    }
  };

  const advanceRoute = async (routeId) => {
    try {
      const updated = await api.advanceRoute(routeId);
      setRoutes(prev => prev.map(r => (r.id === routeId ? updated : r)));
      addToast(`Route ${routeId} stop progression synced with fleet GPS!`, 'info');
    } catch (err) {
      console.warn(`Falling back to local state for advanceRoute ${routeId}:`, err.message);
      setRoutes(prev =>
        prev.map(r => {
          if (r.id === routeId) {
            const newPercent = Math.min(100, r.percent + 15);
            return {
              ...r,
              percent: newPercent,
              status: newPercent === 100 ? 'Delivered' : 'In Transit'
            };
          }
          return r;
        })
      );
      addToast(`Route ${routeId} stop progress updated!`, 'info');
    }
  };

  const value = {
    activeTab,
    setActiveTab,
    sidebarOpen,
    setSidebarOpen,
    batches,
    logFold,
    queueBatch,
    starterData,
    logMicrobialReading,
    routes,
    advanceRoute,
    grains,
    subscriptions,
    notes,
    toasts,
    addToast,
    isBackendConnected,
    isQueueBatchOpen,
    setIsQueueBatchOpen,
    isExportManifestOpen,
    setIsExportManifestOpen,
    isLogMicrobialOpen,
    setIsLogMicrobialOpen
  };

  return <BakeryContext.Provider value={value}>{children}</BakeryContext.Provider>;
}
