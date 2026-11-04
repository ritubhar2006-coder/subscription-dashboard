export const initialSeed = {
  batches: [
    {
      id: 412,
      code: '#412',
      name: 'Country Blonde Sourdough',
      hydration: '78% Hydration',
      grain: 'Organic Red Fife & Spelt',
      status: 'Retarding (14h / 18h)',
      statusType: 'retard',
      description: '96 Boules (850g) in Willow Bannetons • Target Hearth Bake: 05:30 AM Tomorrow',
      doughCoreTemp: '39.2°F',
      location: 'Walk-in A (38.0°F)',
      stageNumber: 4,
      stageName: 'Cold Retard (18h)',
      progressPercent: 77,
      stageProgress: [100, 100, 100, 77, 0],
      started: '09:15 AM Yesterday',
      stageDetail: 'Stage 4: 77% Elapsed (4h remaining until scoring & peel load)',
      estHearthExit: '06:15 AM',
      foldsDone: 4,
      totalFolds: 4
    },
    {
      id: 413,
      code: '#413',
      name: 'Seeded Honey & Dark Rye Batard',
      hydration: '82% Hydration',
      grain: 'Whole Rye & Toasted Sesame',
      status: 'Bulk Ferment • Fold #3 of 4',
      statusType: 'bulk',
      description: "72 Batards • Ambient Proofer Box 2 • Inoculated with 'Eleanor' at 20% levain ratio",
      doughCoreTemp: '77.4°F',
      location: 'Proofer Box 2 (78.0°F)',
      stageNumber: 2,
      stageName: 'Bulk & Folds (75%)',
      progressPercent: 36,
      stageProgress: [100, 75, 0, 0, 0],
      started: '06:30 AM Today',
      stageDetail: 'Next fold due in 18 minutes (Aerate & develop gluten tension)',
      estHearthExit: '03:45 PM',
      foldsDone: 3,
      totalFolds: 4
    },
    {
      id: 414,
      code: '#414',
      name: 'Pain de Campagne',
      hydration: '75% Hydration',
      grain: 'Stoneground Einkorn & Rouge de Bordeaux',
      status: 'Deck Ready in 22m',
      statusType: 'ready',
      description: '54 Heritage Boules • Stone Hearth Oven Ready',
      doughCoreTemp: '42.0°F',
      location: 'Hearth Deck #2 (Lower 475°F)',
      scoreStyle: 'Classic Cross',
      steamPulse: '12 sec',
      stageNumber: 5,
      stageName: 'Stone Deck Bake',
      progressPercent: 92,
      stageProgress: [100, 100, 100, 100, 60],
      started: 'Yesterday 02:00 PM',
      stageDetail: 'Final temperature check passed; peel loader staged.',
      estHearthExit: '07:45 AM',
      foldsDone: 4,
      totalFolds: 4
    },
    {
      id: 415,
      code: '#415',
      name: 'Olive & Herbes Focaccia',
      hydration: '85% Hydration',
      grain: 'Castelvetrano Olives, Fresh Rosemary & Cold Ferment 24h',
      status: 'Ready for Dimpling',
      statusType: 'dimpling',
      description: '18 Half-Sheet Pans • Seasoned Steel',
      doughCoreTemp: '72.1°F',
      location: 'Warm Proof Station 1',
      evooSource: 'Tuscan Cold Press',
      bakeProfile: '450°F High Convection',
      stageNumber: 3,
      stageName: 'Dimple & Herb Dress',
      progressPercent: 84,
      stageProgress: [100, 100, 84, 0, 0],
      started: 'Yesterday 11:00 AM',
      stageDetail: 'EVOO emulsion ready; sea salt flakes weighed.',
      estHearthExit: '11:15 AM',
      foldsDone: 3,
      totalFolds: 3
    }
  ],
  starter: {
    name: "Mother Starter 'Eleanor'",
    origin: 'Continuous Wild Yeast Culture • Established October 2011 • 100% Whole Rye Build',
    healthIndex: 98,
    status: 'Peak Vigorous',
    ph: 3.82,
    riseMultiplier: 3.4,
    chamberTemp: 75.8,
    ambientRh: 82,
    fedAgo: '4h ago',
    ratio: '1:2:2 Ratio',
    offshoots: [
      {
        id: 1,
        name: 'Sweet Stiff Levain (Brioche & Challah)',
        detail: '50% Hydration • 15% Evaporated Cane Sugar • Inoculated 02:00 AM',
        vitality: '94% Vital',
        eta: 'Ready in 45m',
        status: 'active'
      },
      {
        id: 2,
        name: 'Rye Sour Levain Build (Dark Miche)',
        detail: '100% Hydration • Hudson Valley Organic Dark Rye • Inoculated 01:30 AM',
        vitality: '99% Vital',
        eta: 'Peaked',
        status: 'peaked'
      }
    ]
  },
  routes: [
    {
      id: 'A',
      name: 'North Hills & Riverbank',
      van: 'Van 1',
      driver: 'Sam R.',
      loaves: 84,
      stops: 62,
      percent: 78,
      status: 'In Transit',
      badgeClass: 'badge-sage',
      currentLocation: '#48 Elm St (Warm in insulated cotton sacks)'
    },
    {
      id: 'B',
      name: 'Historic Village & Market Sq.',
      van: 'Van 2',
      driver: 'Elena M.',
      loaves: 92,
      stops: 71,
      percent: 44,
      status: 'In Transit',
      badgeClass: 'badge-caramel',
      currentLocation: '112 Warren St at 9:15 AM'
    },
    {
      id: 'C',
      name: 'East Meadow Suburbs',
      van: 'Van 3',
      driver: 'Marcus T.',
      loaves: 72,
      stops: 58,
      percent: 12,
      status: 'Staged at Dock',
      badgeClass: 'badge-outline',
      currentLocation: 'Loading Crates • Departure scheduled for 09:30 AM'
    }
  ],
  grains: [
    {
      id: 1,
      mill: 'Wild Hive Farm Mill',
      name: 'Organic Red Fife Whole Grain',
      provenance: 'Hudson Valley, NY • Extraction 85%',
      stockKg: 840,
      status: 'Healthy',
      statusType: 'healthy'
    },
    {
      id: 2,
      mill: 'Farmer Ground Flour',
      name: 'High Extraction Half-White',
      provenance: 'Trumansburg, NY • Protein 12.4%',
      stockKg: 1420,
      status: 'Healthy',
      statusType: 'healthy'
    },
    {
      id: 3,
      mill: 'Maine Grains',
      name: 'Organic Dark Rye Berries',
      provenance: 'Skowhegan, ME • Coarse Stoneground',
      stockKg: 210,
      status: 'Reorder Soon',
      statusType: 'reorder'
    },
    {
      id: 4,
      mill: 'Small Valley Milling',
      name: 'Heritage Einkorn Grain',
      provenance: 'Dauphin County, PA • Ancient Grain',
      stockKg: 360,
      status: 'Healthy',
      statusType: 'healthy'
    }
  ],
  subscriptions: [
    { id: 'SUB-101', name: 'Eleanor & Marcus Vance', tier: 'Hearth Weekly', loaves: '2 Boules', nextDrop: 'Friday Nov 15', status: 'Active' },
    { id: 'SUB-102', name: 'Anya Kostova', tier: 'Baker’s Specialty', loaves: '1 Batard + Focaccia', nextDrop: 'Friday Nov 15', status: 'Active' },
    { id: 'SUB-103', name: 'Dr. Gregory Henderson', tier: 'Heritage Fortnightly', loaves: '1 Dark Rye', nextDrop: 'Friday Nov 15', status: 'Active' },
    { id: 'SUB-104', name: 'Hudson Valley Culinary Co.', tier: 'Hearth Commercial', loaves: '12 Boules', nextDrop: 'Saturday Nov 16', status: 'Active' },
    { id: 'SUB-105', name: 'Clara Oswald', tier: 'Hearth Weekly', loaves: '2 Boules', nextDrop: 'Saturday Nov 16', status: 'Paused' }
  ],
  notes: [
    { id: 1, stop: 'Stop #52 (Miller)', note: 'Leave in vintage bread box on porch bench.' },
    { id: 2, stop: 'Stop #61 (Anya K.)', note: 'Double wrap in natural wax paper please.' },
    { id: 3, stop: 'Stop #88 (Dr. Henderson)', note: 'Ring bell upon delivery, elderly resident.' }
  ]
};
