# MockMate frontend: Sprint plan

Last updated 2026-12-19. Scope comes from the MVP plan in the backend repo (`mockmate/docs/MVP_PLAN.md`). The backend plan is `mockmate/docs/SPRINT_PLAN.md`. Both plans run on the same 8-week calendar and meet at the API.

Legend: `[x]` done, `[ ]` to do. Tick items off in the PR that completes them.

## Progress

| Sprint | Frontend status |
| --- | --- |
| Sprint 0: Repo, tooling, hosting | In progress (baseline pushed, hosting open) |
| Sprint 1: Auth and app shell | Done on `sprint-1/auth-shell`, awaiting PR |
| Sprint 2: Design system and landing page | In progress (landing page on `sprint-2/landing-page`) |
| Sprint 3: Teacher review queue | Not started |
| Sprint 4: Practice | Not started |
| Sprint 5: AI tutor | Not started |
| Sprint 6: Papers and progress | Not started |
| Sprint 7: Admin, hardening, polish | Not started |
| Sprint 8: Pilot | Not started |

## Architecture

- **Stack:** Next.js 16 (App Router, Cache Components, `proxy.ts`), React 19, Tailwind 4, TypeScript, Zod, Vitest, Playwright, KaTeX for maths.
- **Owns:** pages, UI, login screens, session cookie refresh, route guards, a typed API client.
- **Holds no secrets.** Only `NEXT_PUBLIC_*` values exist here. The Supabase secret key, Anthropic, Voyage and Inngest keys live in the backend.
- **Two server-side parts, both ours:**
  - Session layer (`proxy.ts`, `lib/supabase/*`, `app/(auth)/actions.ts`, `app/auth/callback/route.ts`): talks to Supabase Auth only.
  - Everything else (profile, syllabus, practice, tutor, papers, admin) goes through the backend API with `Authorization: Bearer <access_token>`.
- **API client:** generated from the backend's `/openapi.json` so request and response types cannot drift. One wrapper attaches the token and turns the backend's error shape `{ error: { code, message } }` into typed errors.
- **Identity checks** use `getClaims()`, never `getSession()`. Redirect targets always go through `safeNextPath`.
- **Rule for pages:** server components fetch, client components only where the UI needs state (timer, answer inputs, chat stream).

```text
mockmate-frontend/
├── app/
│   ├── (marketing)/      landing, pricing
│   ├── (auth)/           login, sign-up, server actions
│   ├── auth/callback/    email link and magic link exchange
│   ├── subjects/         subject and topic browser
│   ├── practice/         topic practice
│   ├── papers/           timed papers and results
│   ├── progress/         scores and weak topics
│   ├── tutor/            AI chat
│   ├── review/           teacher queue
│   └── admin/            users, paid switch, reports
├── components/           shared UI (buttons, question card, timer, charts)
├── lib/                  env, Supabase auth clients, auth guards, API client
├── proxy.ts              session refresh and login redirect
└── docs/
```

## Endpoint dependencies

| Sprint | Needs from the backend |
| --- | --- |
| 1 | `GET /v1/health`, `GET` and `PATCH /v1/me`, `GET /v1/subjects`, `GET /v1/subjects/:code/topics`, `/openapi.json` |
| 3 | `/v1/review/*`, `POST /v1/questions/:id/report` |
| 4 | `/v1/practice/next`, `/v1/practice/answer`, `/v1/practice/quota` |
| 5 | `POST /v1/tutor` (server-sent events) |
| 6 | `/v1/papers/*`, `/v1/progress`, `/v1/progress/plan` |
| 7 | `/v1/admin/*` |

A frontend sprint starts when the matching backend endpoints exist in `/openapi.json`. Until then, build against the generated types.

## How we work

- **Cadence:** same as the backend. 8 one-week sprints plus Sprint 0. Plan on Monday, demo and retro on Friday.
- **Definition of done (every task):** merged to `main` through a PR, typed (no `any`), `npm run lint`, `typecheck`, `test` and `build` pass, works at 360px width, has loading, empty and error states, new env vars are in `.env.example`.
- **Branching:** one branch per sprint (`sprint-N/<name>`), small commits, squash-merge to `main`.
- **Types:** `lib/supabase/database.types.ts` is copied from the backend (`src/lib/database.types.ts`) whenever the schema changes. API types come from `/openapi.json`, not from hand-written interfaces.
- **Secrets:** none in this repo. `.env.local` is gitignored.
- **Mobile first:** the audience is on cheap phones and slow data. Keep pages light, avoid large client bundles, load KaTeX only where maths appears.

---

## Sprint 0: Repo, tooling, hosting

- [x] Next.js 16 app with TypeScript, Tailwind 4, ESLint
- [x] Dependencies: `@supabase/ssr`, `@supabase/supabase-js`, `zod`, `katex`, `server-only`
- [x] npm scripts: `dev`, `build`, `start`, `lint`, `typecheck`, `test`, `test:watch`, `test:e2e`
- [x] Vitest configured
- [x] Next.js docs rule for coding agents (`AGENTS.md`)
- [x] `.env.example` documents all env vars, `.env.local` is gitignored
- [x] Baseline pushed to `main` on GitHub
- [ ] Vercel project created and connected to the repo
- [ ] Production env vars set on Vercel
- [ ] Preview deployments working for PRs
- [ ] Custom domain (see decisions)
- [ ] Error monitoring (Sentry free plan, or Vercel logs at minimum)

### Exit
- [ ] `main` deploys to a Vercel URL and the home page loads

---

## Sprint 1 (Week 1): Auth and app shell

**Goal:** a user can sign up, log in, see the subject and topic lists from the API, and sign out. Logged-out users cannot reach app pages.

**Branch:** `sprint-1/auth-shell`.

### Session layer (done)
- [x] `lib/env.ts`: validated public env
- [x] `lib/supabase/client.ts`, `server.ts`, `proxy.ts`: browser, server and session-refresh clients
- [x] `proxy.ts`: refreshes the session, redirects logged-out users to `/login?next=...`, sends logged-in users away from `/login` and `/signup`
- [x] `lib/auth.ts`: `getCurrentUser`, `requireUser`, `requireRole`
- [x] `lib/safe-redirect.ts` with 8 passing tests
- [x] `app/(auth)/actions.ts`: `signIn`, `signUp`, `sendMagicLink`, `signOut`, generic errors so accounts cannot be enumerated
- [x] `app/auth/callback/route.ts`: exchanges the email or magic link code for a session

### Screens
- [x] Shared UI primitives in `components/ui/`: button (variants, loading), input, label, text field, field error, form message, card
- [x] `/login`: email and password form, magic link option, error messages, `next` redirect preserved
- [x] `/signup`: name, email, password, confirmation message
- [x] App shell layout: header with logo, nav (Subjects, Practice, Papers, Progress), user menu with sign out, mobile menu at 360px
- [x] Role-aware nav: Review for teachers and admins, Admin for admins (cosmetic; pages enforce roles)
- [x] `/subjects`: lists Maths 4024 and Physics 5054 from the API
- [x] `/subjects/[code]`: topic list with syllabus points from the API (collapsible per topic, 404 for unknown codes)
- [x] `/account`: edit name and school (`PATCH /v1/me`), field errors from local validation and the API's 400
- [x] Friendly 404, error and loading pages (inline Suspense skeletons per page instead of route-level `loading.tsx`)

### API client
- [x] Add `openapi-typescript` and `openapi-fetch`, script `npm run api:types` that regenerates types from the backend's `/openapi.json` into `lib/api/schema.d.ts` (committed, so CI never needs the backend)
- [x] `lib/api/server.ts`: server-side client that attaches the session access token; `lib/api/errors.ts` maps error responses to a typed `ApiError` and handles 401 by clearing the session and redirecting to `/login`
- [x] `NEXT_PUBLIC_API_URL` documented and validated in `lib/env.ts`
- [x] Switch `getCurrentUser` to read the profile from `GET /v1/me` so the frontend has no direct table queries

### Tests and CI
- [x] Vitest tests for the API error mapper and the form schemas
- [x] Playwright smoke test: sign up, log in, see subjects, sign out (local only, 360px)
- [x] GitHub Actions: `npm ci`, lint, typecheck, test, build

### Exit
- [x] Sign up, log in, subjects, topics and sign out work end to end against the real backend
- [x] A logged-out visit to `/subjects` lands on `/login?next=/subjects`
- [x] A student cannot open `/review` or `/admin`

---

## Sprint 2 (Week 2): Design system and landing page

**Goal:** a consistent look, and a public page that sells the idea. Light sprint because the backend is building RAG.

**Branch:** `sprint-2/design`.

- [ ] Design tokens in Tailwind (colours, spacing, type scale), readable contrast, dark text on light by default
- [ ] Components: select, tabs, badge, alert, modal, spinner, skeleton, empty state, toast
- [ ] Maths rendering component with KaTeX, loaded only on pages that need it
- [x] Landing page: "Know your grade before the exam", how it works in four steps, free vs paid table, call to action (`sprint-2/landing-page`)
- [ ] Pricing page (free tier now, paid shown as coming soon)
- [ ] SEO basics: titles, descriptions, Open Graph image, `robots.txt`, sitemap
- [ ] Accessibility pass: focus states, labels, keyboard navigation
- [ ] Staff-only `/review/sources` page calling `GET /v1/sources/search` (optional, only if the endpoint is ready)
- [ ] Component tests for the form components

### Exit
- [ ] Lighthouse mobile scores of 90 or more for performance and accessibility on the landing page

---

## Sprint 3 (Week 3): Teacher review queue

**Goal:** teachers can review AI-drafted questions as soon as drafts exist.

**Branch:** `sprint-3/review-ui`.

- [ ] `/review` list: filters for subject, topic and status, pagination, counts per status
- [ ] `/review/[id]` detail: stem, options, answer, marks, mark scheme, worked solution, source chunks, with maths rendered
- [ ] Edit form for every field with validation (Zod) that mirrors the API
- [ ] Approve and reject actions, reject requires a note
- [ ] Keyboard shortcuts for approve, reject and next item, since teachers review in bulk
- [ ] Optimistic updates with rollback on error
- [ ] Teacher and admin only, enforced in the layout and by the API
- [ ] Review stats strip: approved today, queue size
- [ ] Playwright test: a teacher approves a draft

### Exit
- [ ] Teachers onboarded and approving real drafts

---

## Sprint 4 (Week 4): Practice

**Goal:** students pick a topic, answer questions and get instant feedback.

**Branch:** `sprint-4/practice`.

- [ ] Practice picker: subject, then topic
- [ ] Question card for MCQ, numeric and short answers, with KaTeX and diagram images
- [ ] Submit flow: disable on submit, show the result without a page reload
- [ ] Feedback panel: score, mark scheme, step-by-step worked answer, note on where marks were lost
- [ ] "Next question" flow
- [ ] Quota banner: questions left today, and a clear message plus upgrade prompt on the 429 response
- [ ] Report question button with a reason (`POST /v1/questions/:id/report`)
- [ ] Never render answer fields before submission (the API omits them, and the UI never asks for them)
- [ ] Mobile layout checked at 360px, with large tap targets for answer options
- [ ] Tests: answer input parsing for numeric entries, quota message states
- [ ] Playwright test: a free student is blocked at question 11

### Exit
- [ ] A student completes 10 questions with feedback, and sees the upgrade prompt on the 11th

---

## Sprint 5 (Week 5): AI tutor

**Goal:** paid students can ask why a step works.

**Branch:** `sprint-5/tutor-ui`.

- [ ] Tutor entry point from the feedback panel ("Ask why") with the question as context
- [ ] `/tutor` chat UI: message list, input, streaming reply rendered as it arrives (server-sent events)
- [ ] Maths and step-by-step formatting in replies (KaTeX plus safe markdown, no raw HTML)
- [ ] Stop-generating button and retry on failure
- [ ] Paid gate: locked state with an upgrade prompt for free students, driven by the API's error code
- [ ] Daily cap message when the tutor limit is reached
- [ ] Handle dropped connections and slow data gracefully
- [ ] Tests: stream parser, gate states

### Exit
- [ ] A paid student gets a streamed answer on a practice question, a free student sees the upgrade prompt

---

## Sprint 6 (Week 6): Papers and progress

**Goal:** full timed papers, a predicted grade, and the weak-topic dashboard.

**Branch:** `sprint-6/papers-ui`.

- [ ] Paper picker: blueprint, duration, marks, and monthly free-limit status
- [ ] Paper session: question navigator, flagged questions, countdown timer driven by the server's `deadline_at` (not the browser clock)
- [ ] Autosave answers (debounced) with a visible saved indicator and retry on failure
- [ ] Resume an in-progress paper after a refresh or reconnect
- [ ] Submit confirmation, automatic submit when time runs out
- [ ] Results page: total score, per-question marks, mark scheme and worked answers, predicted grade labelled as an estimate
- [ ] `/progress`: per-topic scores for everyone (basic), predicted grade and weak-topic dashboard with practice plan for paid students
- [ ] Charts that stay light on slow phones (plain SVG or CSS, no heavy chart library unless proven needed)
- [ ] "Practise this topic" links from weak topics into practice
- [ ] Playwright test: start, autosave, submit, see grade

### Exit
- [ ] A timed paper completes end to end in the UI, and the dashboard shows weak topics

---

## Sprint 7 (Week 7): Admin, hardening, polish

**Branch:** `sprint-7/hardening-ui`.

- [ ] `/admin` users: search, paid toggle, role change, with confirmation dialogs
- [ ] `/admin` reports: reported questions list and triage
- [ ] `/admin` stats: content counts and basic usage
- [ ] Test on real cheap Android phones and slow 3G throttling, fix the worst issues
- [ ] Performance budget: check bundle sizes, lazy-load heavy components, image optimisation
- [ ] Accessibility audit: screen reader pass, colour contrast, focus order
- [ ] Complete loading, empty and error states on every page
- [ ] Security headers and a Content Security Policy
- [ ] Verify no secrets or answer data in the client bundle
- [ ] Playwright suite covers the main flows: auth, practice, paper, tutor gate, review
- [ ] `npm audit` clean

### Exit
- [ ] No P0 or P1 bugs, Lighthouse mobile 90 or more on key pages

---

## Sprint 8 (Week 8): Pilot

- [ ] Onboarding copy for pilot students and teachers
- [ ] In-app feedback link or form
- [ ] Privacy and terms pages (students include minors)
- [ ] Monitor client errors daily during the pilot
- [ ] Fix pilot feedback in a short list of small PRs

### Exit
- [ ] The pilot class used the app for a week without blocking issues

---

## Testing strategy

- **Unit (Vitest):** redirect safety, form schemas, API error mapping, answer parsing, stream parsing.
- **Component:** key forms and the question card.
- **End to end (Playwright):** auth, practice with quota, paper with autosave, tutor gate, teacher approval. Runs against a test Supabase project.
- **Manual:** real phones, slow network, screen reader pass.

## CI

- [x] GitHub Actions: install, lint, typecheck, unit tests, build (Sprint 1)
- [ ] Playwright smoke test in CI against a preview or test backend (Sprint 4)
- [ ] Lighthouse check on the landing page (Sprint 7)

## Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| API and UI drift | Types generated from `/openapi.json`, regenerate on every backend change |
| Session cookie bugs | Single session layer (`proxy.ts` plus `lib/supabase/*`), use `getClaims()`, covered by the Playwright smoke test |
| Slow phones and data | Mobile-first layouts, small bundles, KaTeX loaded only where needed, test on throttled network |
| Timer cheating or drift | Deadline comes from the server, the client timer is display only |
| Answer leakage | UI never requests answer fields before submission, checked in the bundle audit |
| Open redirects | All `next` values pass through `safeNextPath` |

## Decisions needed

- [ ] Production domain, needed by Week 7 (earlier if Vercel previews need a stable name)
- [ ] Logo and brand colours, needed by Week 2
- [x] Whether to use `openapi-typescript` and `openapi-fetch` for the API client: yes (Sprint 1)
- [ ] Privacy policy and terms wording, needed by Week 7
