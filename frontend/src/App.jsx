import React from 'react';
import { BakeryProvider } from './context/BakeryProvider';
import { useBakery } from './context/BakeryContext';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import OverviewView from './components/views/OverviewView';
import FermentationView from './components/views/FermentationView';
import StarterView from './components/views/StarterView';
import SubscriptionsView from './components/views/SubscriptionsView';
import RoutesView from './components/views/RoutesView';
import InventoryView from './components/views/InventoryView';
import QueueBatchModal from './components/modals/QueueBatchModal';
import ExportManifestModal from './components/modals/ExportManifestModal';
import LogMicrobialModal from './components/modals/LogMicrobialModal';
import Toast from './components/common/Toast';

function DashboardContent() {
  const { activeTab } = useBakery();

  const renderActiveView = () => {
    switch (activeTab) {
      case 'fermentation-timelines':
        return <FermentationView />;
      case 'sourdough-starter-health':
        return <StarterView />;
      case 'weekly-subscriptions':
        return <SubscriptionsView />;
      case 'delivery-and-routes':
        return <RoutesView />;
      case 'flour-grain-inventory':
        return <InventoryView />;
      case 'overview':
      default:
        return <OverviewView />;
    }
  };

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-main-wrapper">
        <Header />
        <main className="app-content">
          {renderActiveView()}
        </main>
      </div>

      {/* Global Modals & Notifications */}
      <QueueBatchModal />
      <ExportManifestModal />
      <LogMicrobialModal />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <BakeryProvider>
      <DashboardContent />
    </BakeryProvider>
  );
}
