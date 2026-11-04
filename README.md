# Levain & Crumb — Sourdough Operations & Member Fulfillment Platform

Full-stack artisanal bakery operations and member subscription dashboard for Hudson Valley Hearth No. 4.

## Quick Start (Run Both Services)

### Option 1: One-Click Launch (Windows)
Double-click `run-dev.bat` or run:
```cmd
run-dev.bat
```
This opens both the Express backend and Vite frontend in dedicated terminal windows.

---

### Option 2: Running in Separate Terminals

#### Terminal 1 — Backend (Express REST API)
```powershell
cd backend
npm run dev
```
- API Server: `http://localhost:5000`
- Health Check: `http://localhost:5000/api/health`

#### Terminal 2 — Frontend (React 19 + Vite)
```powershell
cd frontend
npm run dev
```
- Web Application: `http://localhost:5173`
- The frontend automatically reverse-proxies `/api/*` requests to `http://localhost:5000`.

---

## Deployment Guide

### Deployment Model A: Unified Full-Stack (Single Web Service)
Best for Render, Railway, Fly.io, Heroku, DigitalOcean App Platform, or Docker containers.
The backend serves both the `/api/*` REST endpoints and the compiled React static bundle.

1. **Build Step:**
   ```bash
   npm run build
   ```
   *(Runs `vite build` in `frontend/`, outputting to `frontend/dist`)*
2. **Start Step:**
   ```bash
   npm start
   ```
   *(Starts Node.js Express server on `$PORT`, serving API and static assets with SPA fallback)*
3. **Environment Variables:**
   - `PORT`: Server port (automatically assigned by hosting platforms).
   - `NODE_ENV`: Set to `production`.
   - `CORS_ORIGIN`: Set to `*` or your custom domain.

---

### Deployment Model B: Decoupled Deployment (Frontend on Vercel/Netlify, Backend on Cloud)
Best for hosting the frontend on Edge/CDN platforms (Vercel, Netlify, Cloudflare Pages) and backend on a cloud container.

1. **Deploy Backend (e.g., Render / Railway):**
   - Root / Subfolder: `backend`
   - Start Command: `npm start`
   - Set Environment Variables:
     - `PORT`: (provided by host)
     - `CORS_ORIGIN`: `https://your-frontend-app.vercel.app`
2. **Deploy Frontend (e.g., Vercel / Netlify):**
   - Root / Subfolder: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Set Environment Variable:
     - `VITE_API_URL`: `https://your-backend-api.onrender.com/api`

---

## Verification & Pre-Deployment Tests

Verify code quality and end-to-end API health before deploying:
```bash
# Run backend API contract and security header suite
npm test

# Run frontend zero-warning linter
npm run lint

# Build production assets
npm run build
```
