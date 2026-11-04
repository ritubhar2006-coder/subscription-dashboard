import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { initialSeed } from './initialSeed.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, 'data.json');

// Memory state cache for resilience in read-only / serverless container environments
let memoryDb = null;

const cloneSeed = () => JSON.parse(JSON.stringify(initialSeed));

// Initialize database file if it doesn't exist
function initDb() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      const seed = cloneSeed();
      fs.writeFileSync(DATA_FILE, JSON.stringify(seed, null, 2), 'utf-8');
      memoryDb = seed;
    }
  } catch (err) {
    console.warn('Note: File storage not writable or read-only runtime detected, using in-memory store:', err.message);
    if (!memoryDb) memoryDb = cloneSeed();
  }
}

initDb();

export function readDb() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(content);
      memoryDb = parsed;
      return parsed;
    }
  } catch (err) {
    console.warn('Error reading db file, falling back to memory store:', err.message);
  }

  if (!memoryDb) {
    memoryDb = cloneSeed();
  }
  return memoryDb;
}

export function writeDb(data) {
  memoryDb = data;
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.warn('Filesystem write not permitted or failed, state preserved in memory:', err.message);
    return true;
  }
}

export const dbService = {
  // Batches
  getBatches: () => readDb().batches || [],
  
  getBatchById: (id) => {
    const batches = readDb().batches || [];
    return batches.find(b => Number(b.id) === Number(id));
  },

  addBatch: (batchData) => {
    const db = readDb();
    const batches = db.batches || [];
    const maxId = batches.length > 0 ? Math.max(...batches.map(b => Number(b.id) || 0)) : 415;
    const newId = maxId + 1;
    
    const rawHydration = batchData.hydration || 78;
    const hydrationStr = String(rawHydration).includes('%')
      ? String(rawHydration)
      : `${rawHydration}% Hydration`;

    const rawTemp = batchData.coreTemp || 76.5;
    const tempStr = String(rawTemp).includes('°')
      ? String(rawTemp)
      : `${rawTemp}°F`;

    const newBatch = {
      id: newId,
      code: `#${newId}`,
      name: (batchData.name || 'Artisan Country Boule').trim(),
      hydration: hydrationStr,
      grain: (batchData.grain || 'Organic Red Fife & Stoneground White').trim(),
      status: 'Autolyse Initiated (Stage 1)',
      statusType: 'autolyse',
      description: `${batchData.boules || 60} Boules • Fresh Mix Inoculated`,
      doughCoreTemp: tempStr,
      location: (batchData.location || 'Proofer Station 3').trim(),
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

    db.batches = [newBatch, ...batches];
    writeDb(db);
    return newBatch;
  },

  logFold: (id) => {
    const db = readDb();
    const batch = (db.batches || []).find(b => Number(b.id) === Number(id));
    if (!batch) return null;

    const newFolds = Math.min(batch.totalFolds, (batch.foldsDone || 0) + 1);
    const isComplete = newFolds >= batch.totalFolds;

    batch.foldsDone = newFolds;
    batch.status = isComplete 
      ? 'Bulk Ferment Complete • Ready to Shape' 
      : `Bulk Ferment • Fold #${newFolds} of ${batch.totalFolds}`;
    batch.stageDetail = isComplete 
      ? 'Gluten matrix fully tensioned. Pre-shape scheduled.' 
      : `Fold #${newFolds} logged. Next fold in 30 mins.`;

    writeDb(db);
    return batch;
  },

  // Starter
  getStarter: () => readDb().starter || {},
  
  updateStarterReading: ({ ph, riseMultiplier, chamberTemp }) => {
    const db = readDb();
    const starter = db.starter || {};

    if (ph !== undefined && !isNaN(parseFloat(ph))) {
      starter.ph = parseFloat(ph);
    }
    if (riseMultiplier !== undefined && !isNaN(parseFloat(riseMultiplier))) {
      starter.riseMultiplier = parseFloat(riseMultiplier);
    }
    if (chamberTemp !== undefined && !isNaN(parseFloat(chamberTemp))) {
      starter.chamberTemp = parseFloat(chamberTemp);
    }
    starter.fedAgo = 'Reading verified just now';

    db.starter = starter;
    writeDb(db);
    return starter;
  },

  // Routes
  getRoutes: () => readDb().routes || [],
  
  advanceRoute: (id) => {
    const db = readDb();
    const route = (db.routes || []).find(r => String(r.id) === String(id));
    if (!route) return null;

    const newPercent = Math.min(100, (route.percent || 0) + 15);
    route.percent = newPercent;
    route.status = newPercent === 100 ? 'Delivered' : 'In Transit';
    if (newPercent === 100) {
      route.currentLocation = 'All scheduled deliveries fulfilled for this route';
      route.badgeClass = 'badge-sage';
    }

    writeDb(db);
    return route;
  },

  // Grains
  getGrains: () => readDb().grains || [],

  // Subscriptions & Notes
  getSubscriptions: () => readDb().subscriptions || [],
  getNotes: () => readDb().notes || []
};
