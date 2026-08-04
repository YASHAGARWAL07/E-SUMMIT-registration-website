# ENAC E-Summit 2026

Production frontend for the ENAC 3-Day Innovation & Entrepreneurship Fest at CURAJ, 13–15 September 2026.

## Stack

- React 19 + TypeScript
- Vite 8
- Framer Motion
- MERN-ready application boundary

This revision intentionally contains no backend. The participant form keeps a local browser draft and is ready to connect to an Express/Node API backed by MongoDB in the backend phase.

## Run

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

## Build

```bash
npm run lint
npm run build
```

Vercel is configured to deploy the Vite `dist` output and rewrite client-side routes to `index.html`.
