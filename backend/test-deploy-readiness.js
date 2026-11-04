import http from 'http';
import app from './src/server.js';

async function runTests() {
  const PORT = 5099;
  const server = http.createServer(app);
  
  await new Promise((resolve) => server.listen(PORT, resolve));
  console.log(`Test server running on http://localhost:${PORT}`);

  const baseUrl = `http://localhost:${PORT}`;
  let passed = 0;
  let failed = 0;

  async function check(name, fn) {
    try {
      await fn();
      console.log(`  ✓ ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ✗ ${name}:`, err.message);
      failed++;
    }
  }

  console.log('\n--- VERIFYING BACKEND REST API & SECURITY ---');

  // 1. Health check & Security headers
  await check('GET /api/health with security headers', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    if (data.status !== 'healthy') throw new Error(`Unexpected status: ${data.status}`);
    if (res.headers.get('x-content-type-options') !== 'nosniff') throw new Error('Missing nosniff header');
    if (res.headers.get('x-frame-options') !== 'SAMEORIGIN') throw new Error('Missing x-frame-options header');
    if (res.headers.get('x-powered-by')) throw new Error('x-powered-by should be disabled');
  });

  // 2. Batches
  await check('GET /api/batches returns batches array', async () => {
    const res = await fetch(`${baseUrl}/api/batches`);
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const json = await res.json();
    if (!Array.isArray(json.data) || json.data.length === 0) throw new Error('No batches returned');
  });

  // 3. Create batch
  await check('POST /api/batches creates and validates batch', async () => {
    const res = await fetch(`${baseUrl}/api/batches`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Heritage Spelt Batard',
        hydration: 82,
        grain: 'Stoneground Spelt',
        boules: 48,
        coreTemp: 77.2,
        location: 'Proofer Box 1'
      })
    });
    if (res.status !== 201) throw new Error(`Expected 201, got ${res.status}`);
    const json = await res.json();
    if (!json.data || !json.data.id) throw new Error('Failed to return created batch');
  });

  // 4. Batch fold
  await check('PATCH /api/batches/:id/fold logs coil fold', async () => {
    const res = await fetch(`${baseUrl}/api/batches/413/fold`, { method: 'PATCH' });
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const json = await res.json();
    if (!json.data || typeof json.data.foldsDone !== 'number') throw new Error('Failed to update folds');
  });

  // 5. Starter
  await check('GET /api/starter returns starter telemetry', async () => {
    const res = await fetch(`${baseUrl}/api/starter`);
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const json = await res.json();
    if (!json.data || typeof json.data.ph !== 'number') throw new Error('Invalid starter data');
  });

  // 6. Log starter reading
  await check('POST /api/starter/reading updates telemetry', async () => {
    const res = await fetch(`${baseUrl}/api/starter/reading`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ph: 3.84, riseMultiplier: 3.5, chamberTemp: 76.0 })
    });
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const json = await res.json();
    if (json.data.ph !== 3.84) throw new Error('Starter reading did not update');
  });

  // 7. Routes
  await check('GET /api/routes and PATCH /api/routes/:id/advance', async () => {
    const res = await fetch(`${baseUrl}/api/routes`);
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const json = await res.json();
    if (!Array.isArray(json.data)) throw new Error('Invalid routes');

    const advanceRes = await fetch(`${baseUrl}/api/routes/B/advance`, { method: 'PATCH' });
    if (!advanceRes.ok) throw new Error(`Advance failed: ${advanceRes.status}`);
  });

  // 8. Grains
  await check('GET /api/grains returns stock', async () => {
    const res = await fetch(`${baseUrl}/api/grains`);
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const json = await res.json();
    if (!Array.isArray(json.data)) throw new Error('Invalid grains');
  });

  // 9. Subscriptions & Notes
  await check('GET /api/subscriptions and /api/subscriptions/notes', async () => {
    const subRes = await fetch(`${baseUrl}/api/subscriptions`);
    if (!subRes.ok) throw new Error(`Status ${subRes.status}`);
    const notesRes = await fetch(`${baseUrl}/api/subscriptions/notes`);
    if (!notesRes.ok) throw new Error(`Status ${notesRes.status}`);
  });

  // 10. Static frontend dist serving
  await check('GET / serves production built React HTML', async () => {
    const res = await fetch(`${baseUrl}/`);
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const html = await res.text();
    if (!html.includes('<div id="root">') && !html.includes('Levain')) {
      throw new Error('Did not receive React index.html');
    }
  });

  // 11. 404 API handling
  await check('GET /api/unknown returns 404 JSON', async () => {
    const res = await fetch(`${baseUrl}/api/unknown-endpoint`);
    if (res.status !== 404) throw new Error(`Expected 404, got ${res.status}`);
    const json = await res.json();
    if (json.success !== false) throw new Error('Expected success: false in 404');
  });

  console.log(`\nResults: ${passed} passed, ${failed} failed.\n`);
  
  server.close();
  process.exit(failed > 0 ? 1 : 0);
}

runTests();
