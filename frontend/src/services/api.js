const getApiBase = () => {
  const envUrl = import.meta.env.VITE_API_URL;
  if (!envUrl) return '/api';
  const trimmed = envUrl.trim().replace(/\/+$/, '');
  return trimmed.endsWith('/api') ? trimmed : `${trimmed}/api`;
};

const API_BASE = getApiBase();

export const api = {
  // Batches
  async getBatches() {
    const res = await fetch(`${API_BASE}/batches`);
    if (!res.ok) throw new Error(`Failed to fetch batches: ${res.statusText}`);
    const json = await res.json();
    return json.data || json;
  },

  async createBatch(batchData) {
    const res = await fetch(`${API_BASE}/batches`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(batchData)
    });
    if (!res.ok) throw new Error(`Failed to create batch: ${res.statusText}`);
    const json = await res.json();
    return json.data || json;
  },

  async logFold(id) {
    const res = await fetch(`${API_BASE}/batches/${id}/fold`, {
      method: 'PATCH'
    });
    if (!res.ok) throw new Error(`Failed to log fold: ${res.statusText}`);
    const json = await res.json();
    return json.data || json;
  },

  // Starter
  async getStarter() {
    const res = await fetch(`${API_BASE}/starter`);
    if (!res.ok) throw new Error(`Failed to fetch starter: ${res.statusText}`);
    const json = await res.json();
    return json.data || json;
  },

  async logMicrobialReading(reading) {
    const res = await fetch(`${API_BASE}/starter/reading`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reading)
    });
    if (!res.ok) throw new Error(`Failed to log reading: ${res.statusText}`);
    const json = await res.json();
    return json.data || json;
  },

  // Routes
  async getRoutes() {
    const res = await fetch(`${API_BASE}/routes`);
    if (!res.ok) throw new Error(`Failed to fetch routes: ${res.statusText}`);
    const json = await res.json();
    return json.data || json;
  },

  async advanceRoute(id) {
    const res = await fetch(`${API_BASE}/routes/${id}/advance`, {
      method: 'PATCH'
    });
    if (!res.ok) throw new Error(`Failed to advance route: ${res.statusText}`);
    const json = await res.json();
    return json.data || json;
  },

  // Grains
  async getGrains() {
    const res = await fetch(`${API_BASE}/grains`);
    if (!res.ok) throw new Error(`Failed to fetch grains: ${res.statusText}`);
    const json = await res.json();
    return json.data || json;
  },

  // Subscriptions & Notes
  async getSubscriptions() {
    const res = await fetch(`${API_BASE}/subscriptions`);
    if (!res.ok) throw new Error(`Failed to fetch subscriptions: ${res.statusText}`);
    const json = await res.json();
    return json.data || json;
  },

  async getNotes() {
    const res = await fetch(`${API_BASE}/subscriptions/notes`);
    if (!res.ok) throw new Error(`Failed to fetch notes: ${res.statusText}`);
    const json = await res.json();
    return json.data || json;
  }
};
