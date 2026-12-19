# MockMate Frontend

Next.js web app for MockMate, an O Level exam practice platform: timed papers, instant marking, worked answers.

This repo holds the UI only. Business logic (marking, AI tutor, content pipeline) lives in the backend repo, `mockmate`, which also holds the planning docs (`docs/MVP_PLAN.md`, `docs/SPRINT_PLAN.md`).

## How it fits together

- **Auth:** the browser signs in with Supabase Auth. `proxy.ts` refreshes the session cookie on every request.
- **Data:** the frontend calls the backend REST API (`NEXT_PUBLIC_API_URL`) with the user's Supabase access token as a Bearer token.
- **No secrets here.** Only `NEXT_PUBLIC_*` values. The Supabase secret key, Anthropic and Voyage keys exist only in the backend.

## Setup

```bash
cp .env.example .env.local   # then fill in the values
npm install
npm run dev                  # http://localhost:3000
```

The backend should be running on `http://localhost:4000` for anything beyond login.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no emit |
| `npm test` | Vitest unit tests |
| `npm run test:e2e` | Playwright end-to-end tests |

## Layout

```text
app/          routes (pages, layouts, server actions, auth callback)
components/   shared UI
lib/          env validation, Supabase clients, auth helpers
proxy.ts      session refresh and login redirect (Next.js 16 proxy)
```
