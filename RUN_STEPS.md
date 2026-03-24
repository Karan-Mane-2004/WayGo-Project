## WayGo – Run steps (React + Node/Express + MongoDB)

### Prerequisites
- **Node.js**: 18+ (recommended 20+)
- **MongoDB**: MongoDB Atlas (recommended) or local MongoDB Community Server

### 1) Configure environment variables (MongoDB)
1. Copy `.env.example` → `.env` in the repo root.
2. Fill values:
   - `MONGO_URI`
   - (optional) `PORT` (defaults to 5000)

Notes:
- `.env` is ignored by git (do not commit secrets).

### 2) Install frontend dependencies
From repo root:

```bash
npm install
```

### 3) Run the backend (Express API)
Open a new terminal in the repo root and run:

```bash
cd backend
npm install
node server.js
```

Expected logs:
- `✅ Database connection verified: ...`
- `MongoDB Connected`
- `Server running on http://localhost:5000`

### 4) Verify MongoDB connectivity (HTTP checks)
With backend running:

- Health:
  - `GET http://localhost:5000/health`
  - Response: `{ "status": "ok" }`

- DB test:
  - `GET http://localhost:5000/test-db`
  - Response: `{ "success": true, "key": "...", "value": {...} }`
  - On error: `{ "success": false, "error": "..." }`

### 5) Run the frontend (React / Vite)
From repo root (separate terminal):

```bash
npm run dev
```

Open the URL Vite prints (currently: `http://localhost:3000/`).

You should see:
- **Server Connected ✅** (top-right) if the backend is reachable
- **Server Offline** if the backend isn’t running / reachable

### Optional: override backend URL used by the frontend
Create `.env.local` in repo root:

```bash
VITE_API_BASE_URL=http://localhost:5000/make-server-47828790
```

Restart `npm run dev`.

