# Internal Docs RAG — Frontend (Vite + React)

## Quick start

1. Copy `.env.example` to `.env` and set `VITE_BACKEND_URL` to your backend URL, e.g.:
   ```
   VITE_BACKEND_URL=http://localhost:8080/api
   ```

2. Install:
   ```
   npm install
   ```

3. Run dev server:
   ```
   npm run dev
   ```

4. Open the app at the printed Vite URL (default http://localhost:5173).

## Features
- Upload documents (calls `/api/docs/upload`)
- Chat UI (calls `/api/docs/chat` or `/api/docs/query`)
- Documents list and delete
- Dark mode toggle