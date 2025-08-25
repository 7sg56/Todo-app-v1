# MakeShift Todo


A minimal To-Do list app with a RESTful Express backend and a vanilla JavaScript frontend.  
Tasks are stored in-memory on the backend (v2) and fetched via API. CORS is enabled for frontend-backend integration.


## Features
- Add, complete, and delete tasks
- Tasks are saved on the backend (in-memory for now)
- REST API: `/api/tasks` (GET, POST, DELETE, PUT)
- CORS enabled for frontend-backend separation
- Simple, responsive UI


## Usage

### Backend
1. Install dependencies: `npm install`
2. Start backend: `npm run dev` or `node server.js`
   - Default port: 3000

### Frontend
1. Open `index.html` with Live Server (default: http://127.0.0.1:5500)
2. The frontend will communicate with the backend via API calls (CORS enabled)
3. Add, complete, or delete tasks — changes are synced with the backend


## Structure

- `index.html` — Main page
- `styles.css` — Styles
- `script.js` — Frontend logic (fetches from backend)
- `server.js` — Express backend (REST API)
- `tasks.js` — In-memory task storage


## Roadmap

- v1: Frontend only (localStorage, no backend)
- v2: Dedicated backend (Express); REST API
- v3: React rewrite and dedicated storage (Mongo/Postgres)
- v4: Authentication, cloud sync, and more

## License

MIT
