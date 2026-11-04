import React from 'react';
import ArtisanBanner from '../dashboard/ArtisanBanner';
import MetricsMatrix from '../dashboard/MetricsMatrix';
import BatchPipeline from '../dashboard/BatchPipeline';
import StarterHealthHub from '../dashboard/StarterHealthHub';
import RouteLogistics from '../dashboard/RouteLogistics';
import GrainInventory from '../dashboard/GrainInventory';

export default function OverviewView() {
  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <ArtisanBanner />
      <MetricsMatrix />
      <BatchPipeline />

      <div className="dashboard-grid-dual">
        <StarterHealthHub />
        <RouteLogistics />
      </div>

      <GrainInventory />
    </div>
  );
}
