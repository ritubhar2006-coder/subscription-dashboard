import React from 'react';
import { useBakery } from '../../context/BakeryContext';

export default function Sidebar() {
  const { activeTab, setActiveTab, sidebarOpen, setSidebarOpen, starterData } = useBakery();

  const navItems = [
    { id: 'overview', label: 'Dashboard Overview', icon: 'dashboard' },
    { id: 'fermentation-timelines', label: 'Fermentation Timelines', icon: 'timer' },
    { id: 'sourdough-starter-health', label: 'Starter & Levain Health', icon: 'science' },
    { id: 'weekly-subscriptions', label: 'Crumb Club Subscriptions', icon: 'loyalty' },
    { id: 'delivery-and-routes', label: 'Delivery & Routes', icon: 'local_shipping' },
    { id: 'flour-grain-inventory', label: 'Flour & Grain Inventory', icon: 'inventory_2' },
  ];

  return (
    <>
      {/* Mobile overlay backdrop */}
      {sidebarOpen && (
        <div 
          className="modal-backdrop"
          style={{ zIndex: 45 }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`app-sidebar ${sidebarOpen ? 'open' : ''}`}>
        {/* Brand Header */}
        <div className="sidebar-brand">
          <img
            src="/assets/logo.png"
            alt="Levain & Crumb Artisan Logo"
            className="sidebar-brand-logo"
            onError={(e) => {
              // fallback if logo fails
              e.target.style.display = 'none';
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span className="font-headline-sm" style={{ color: 'var(--color-primary)', lineHeight: 1.1 }}>
              Levain &amp; Crumb
            </span>
            <span className="font-label-sm" style={{ color: 'var(--color-outline)' }}>
              Bakehouse Portal
            </span>
          </div>
        </div>

        {/* Bakehouse Location Tag */}
        <div className="sidebar-bakehouse-tag">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-tertiary)' }} className="font-label-sm">
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-tertiary)' }} className="animate-pulse"></span>
            <span style={{ fontWeight: 600 }}>Bakehouse No. 4</span>
          </div>
          <span className="font-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
            Hudson Valley Hearth
          </span>
        </div>

        {/* Main Nav Links */}
        <nav className="sidebar-nav">
          {navItems.map(item => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Levain Health Mini-Widget */}
        <div className="sidebar-bottom-widget">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} className="font-label-sm">
            <span style={{ color: 'var(--color-on-surface-variant)' }}>Levain Health Ratio</span>
            <span style={{ color: 'var(--color-tertiary)', fontWeight: 600 }}>Optimal (pH {starterData.ph})</span>
          </div>

          <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--color-surface-dim)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
            <div style={{ width: `${starterData.healthIndex}%`, height: '100%', backgroundColor: 'var(--color-tertiary)', borderRadius: 'var(--radius-full)' }}></div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-outline)' }} className="font-label-sm">
            <span>Temp: {starterData.chamberTemp}°F</span>
            <span>Rise: {starterData.riseMultiplier}x</span>
          </div>
        </div>
      </aside>
    </>
  );
}
