# Collaborative Code Editor

A real-time collaborative JavaScript code editor built with React, Monaco Editor, Yjs, Socket.IO, and Express — containerized with a multi-stage Docker build. Multiple users can join with a username, see who is currently active, and edit the same document simultaneously with conflict-free synchronization (CRDT).

## Features

- **Real-time collaborative editing** powered by Yjs CRDTs (`yjs`, `y-monaco`, `y-socket.io`).
- **Monaco Editor integration** (`@monaco-editor/react`) with dark theme and JavaScript syntax highlighting.
- **Active user presence** showing connected users in the sidebar via Yjs awareness.
- **Username join flow** stored in the URL query string (`?username=<name>`).
- **Single-container deployment** using a multi-stage Docker build where Express serves the compiled React frontend alongside the Socket.IO server.
- **Health check endpoint** (`GET /health`) ready for container orchestrators and load balancers.

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite 7, Tailwind CSS 4, Monaco Editor (`@monaco-editor/react`) |
| **Real-Time Sync** | Yjs, `y-monaco`, `y-socket.io` |
| **Backend** | Node.js 20, Express 5, Socket.IO 4, `y-socket.io` |
| **Containerization** | Docker (multi-stage build on `node:20-alpine`) |

## Project Structure

```text
.
├── Backend/
│   ├── package.json
│   └── server.js            # Express static server, /health route & YSocketIO setup
├── Frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js       # Vite + Tailwind CSS + monaco-editor export alias
│   ├── public/
│   └── src/
│       ├── main.jsx
│       └── app/
│           ├── App.css
│           └── App.jsx      # Username join flow, user list & collaborative editor
├── dockerfile               # Multi-stage build (Frontend dist -> Backend/public)
├── .dockerignore
└── .gitignore
```

## Running with Docker (Recommended)

Build and run the combined frontend + backend image on port `3000`:

```bash
docker build -f dockerfile -t collab-code-editor .
docker run -p 3000:3000 collab-code-editor
```

Then open [http://localhost:3000](http://localhost:3000).

## Local Development

Install dependencies in both folders:

```bash
npm --prefix Backend install
npm --prefix Frontend install
```

### Run Backend
```bash
npm --prefix Backend run dev
# or
npm --prefix Backend start
```
The server starts on `http://localhost:3000`.

### Run Frontend
```bash
npm --prefix Frontend run dev
```

> **Note:** `Frontend/src/app/App.jsx` connects Socket.IO to the same origin (`new SocketIOProvider("/", "monaco", ...)`). In Docker, Express serves both the UI and WebSocket endpoint from port `3000`. When running the Vite dev server separately, either add a `/socket.io` proxy to `Frontend/vite.config.js` or build the frontend (`npm --prefix Frontend run build`) and copy `Frontend/dist` to `Backend/public`.

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/` | Serves the React frontend (`public/index.html`) |
| `GET` | `/health` | Returns `{ "message": "ok", "success": true }` (`200 OK`) |
| `WS` | `/socket.io` | Yjs collaboration and awareness sync channel (`y-socket.io`) |
