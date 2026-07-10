# Chaba Ta3i — 30-Day Build & Deploy Plan (Web-Only)

**Scope change from the original 80-day plan:** mobile (`apps/mobile`) is cut. This plan builds and deploys a complete, real, working web app: React frontend + Node/Express/Postgres backend + Claude-powered AI Coach, live on the internet by Day 30. Mobile becomes an optional Day 31+ stretch goal once this is live, not part of the 30-day commitment.

**Rhythm:** 7+ hrs/day. Every day: Learn → Build (real project code, typed by hand) → Review with LLM → Commit & push.

---

## PHASE 1 — Days 1–5: JS/TS Foundations (compressed)
*Only what's needed to read/write the code you'll use in Phases 2–4. All code lives in `packages/shared/`.*

**Day 1** — Variables, functions, operators → finish `packages/shared/glowScore.js` (physicalScore, spiritualScore, overallGlowScore functions + test calls).
**Day 2** — Arrays/objects/destructuring → write `packages/shared/streak.js` (calculateStreak function operating on an array of check-in booleans).
**Day 3** — TypeScript basics (interfaces, types) → convert both files to `.ts`, write `packages/shared/types.ts` with `Habit`, `CheckIn`, `Mood`, `User`, `ChatMessage`, `GlowScore` types.
**Day 4** — async/await + fetch → small test script hitting a free public API, to get comfortable before Day 9 (real backend calls).
**Day 5** — Git fluency + review/catch-up buffer. Confirm `packages/shared` is clean, typed, committed, pushed.

---

## PHASE 2 — Days 6–13: React Web App (`apps/web`)
*Built against mock/local data first, connected to the real backend in Phase 3.*

**Day 6** — `npm create vite@latest apps/web -- --template react-ts`. Build static `HabitCard` component.
**Day 7** — `useState` — toggleable habit completion on `HabitCard`.
**Day 8** — `HabitList` rendering an array of mock habits; lift state up.
**Day 9** — `useEffect` + fetch from a local mock (json-server or a static JSON file) instead of hardcoded array.
**Day 10** — `AddHabitForm` (controlled inputs) — add new habit to the list.
**Day 11** — React Router — set up pages: `Login`, `Dashboard`, `Journal`, `Chat`. (Cut `Home`/marketing page and `Report` page to their own slot later — keep the page count lean.)
**Day 12** — Global state (Zustand) — `useHabits`, `useAuth` stores. Tailwind styling pass + build the `GlowMeter` component (circular progress ring).
**Day 13** — Journal page (mood picker + text entry) + static Chat UI (`ChatBubble` components, no AI yet). Commit: full mock-data web app clickable end to end.

---

## PHASE 3 — Days 14–21: Backend (`server/`)
*Where mock data becomes real, and the web app gets connected to it.*

**Day 14** — Express + TS set up in `server/`. `GET /health` route. Folder structure: `routes/`, `controllers/`, `services/`, `middleware/`.
**Day 15** — PostgreSQL set up (use a free hosted instance — Neon or Supabase — to skip local install friction) + Prisma installed, `schema.prisma` with `User`, `Habit`, `CheckIn`, `Mood`, `ChatMessage` models, first migration run.
**Day 16** — Signup route (bcrypt password hashing) + Login route (JWT). Test both in Postman.
**Day 17** — Auth middleware protecting routes. Habit CRUD routes (create/read/update/delete), scoped to logged-in user.
**Day 18** — CheckIn routes (`POST /checkins`, `GET /checkins`) + Mood routes (`POST /moods`, `GET /moods`).
**Day 19** — Move `streak.ts` and `glowScore.ts` logic from `packages/shared` into `services/` on the backend, now operating on real DB rows. `GET /habits/:id/streak` and `GET /glow-score` return real computed values.
**Day 20** — Connect `apps/web` to the real backend: replace every mock fetch with real API calls (`lib/api.ts`), wire real login/signup forms to real auth.
**Day 21** — Validation (`zod`) + centralized error handling. Full backend review/bug-bash buffer: test signup → login → add habit → check in → real Glow Score, end to end through the actual web UI.

---

## PHASE 4 — Days 22–26: AI Coach + Signature Feature
*What makes this more than a habit tracker.*

**Day 22** — Anthropic API basics: standalone test script sending one prompt, confirming a response comes back.
**Day 23** — Design Chaba's system prompt (tone, boundaries, what user data she's allowed to reference). Build `POST /chat`: pulls the user's recent habits/streaks/moods as context, sends to Claude, returns reply.
**Day 24** — `ChatMessage` table wired up — persist every message + reply, `GET /chat/history`. Connect the real chat UI (Day 13's static screen) to this real endpoint.
**Day 25** — Weekly Glow Report: backend service aggregating a week of data + a simple `Report` page on the frontend displaying it (this replaces the "Home" page you cut on Day 11 — one clean extra page, not two).
**Day 26** — Glow Level / XP system: map cumulative score history to levels 1–10 with names, show current level badge on the Dashboard. Full feature bug-bash — click through everything as a real user.

---

## PHASE 5 — Days 27–30: Deployment & Packaging

**Day 27** — Secrets/env audit (`.env`, `.env.example`, confirm nothing sensitive is committed). Deploy backend + DB (Render or Railway for the server, Neon/Supabase for Postgres if not already hosted there).
**Day 28** — Deploy `apps/web` to Vercel, pointed at the live backend URL. Full live QA pass: signup → habits → check-ins → AI chat → weekly report, all on the real deployed app.
**Day 29** — Write the real README (update the Status line, add a "Live Demo" section with your real URL, add screenshots). Fix any last bugs found during QA.
**Day 30** — Record a short demo video, write a one-paragraph case study ("built in 30 days using only LLMs, no tutorials"), and write your reflection: what you learned, what you'd add next (this is exactly where mobile, private mode, or extra habit types become your "v2 list").

---

## If you finish early

Don't add scope to the deployed app — instead, either: (a) start the React Native mobile app as a bonus using the same backend, or (b) polish/harden what exists (better error states, tests, accessibility). Extra time should go toward depth or a clean bonus, not toward last-minute feature creep before a deploy deadline.

---

**Progress:** 0 / 30 days complete