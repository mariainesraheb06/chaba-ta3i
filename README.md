# Chaba Ta3i 🌸

Chaba Ta3i is a full-stack + mobile personal transformation app that helps a girl track her "glow up" journey — physical, mental, emotional, spiritual, and personal growth — through daily habits, mood journaling, and an AI coach that gives advice based on her real data, not generic tips.

## The Core Idea

Instead of a generic habit tracker, Chaba Ta3i is built around one evolving number: the **Glow Score** — a live snapshot of a user's overall transformation, calculated from 5 pillars:

- 🏃 **Physical** — gym, water intake, sleep, skincare
- 🧠 **Mental** — journaling, screen time, mood tracking
- 💖 **Confidence** — self-care rituals, affirmations
- 🕌 **Spiritual** — prayer, dhikr, gratitude
- 📚 **Growth** — reading, learning, no-scroll streaks

Each habit a user logs feeds into one of these pillars. The pillars combine into the overall Glow Score, which levels up over time (Level 1 "Waking Up" → Level 10 "Full Bloom").

## Core Features

- **Daily Check-In** — a 30-second ritual: tick off habits, log mood, write one line in the journal.
- **Glow Meter** — a visual (circular progress ring) showing the current overall score and per-pillar breakdown.
- **Streaks** — consecutive-day tracking per habit, to build consistency.
- **Glow Level / XP System** — cumulative progress mapped to named levels with visual badges.
- **AI Coach ("Chaba")** — a chat feature powered by the Claude API. Unlike a generic chatbot, Chaba is given the user's actual habit history, streaks, and mood trends as context, so her advice is personalized (e.g. noticing a mood dip after several skipped gym days and suggesting a lighter plan).
- **Weekly Glow Report** — an auto-generated, shareable summary of the week's progress across all 5 pillars.
- **Private Mode** — a toggle to hide sensitive pillars (spiritual, confidence) from the main dashboard view, since that data can be personal.
- **Cross-Platform** — full feature parity between the web app and the mobile app, backed by the same account and data.

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| Web frontend | React + Vite + TypeScript + Tailwind CSS | Fast dev experience, shares mental model with mobile |
| Mobile | React Native (Expo) | Reuses React knowledge, one codebase for iOS + Android |
| Backend | Node.js + Express + TypeScript | Same language as frontend, one skill set end to end |
| Database | PostgreSQL + Prisma ORM | Habits, streaks, and users are relational data |
| Auth | JWT + bcrypt | Stateless, secure, industry-standard |
| AI Coach | Anthropic Claude API | Context-aware coaching using the user's real logged data |
| Hosting | Vercel (web), Render/Railway (backend + DB), Expo EAS (mobile builds) | Free-tier friendly, beginner-accessible |

## Project Structure

chaba-ta3i/
├── apps/
│   ├── web/                      # React + Vite + TS web app
│   │   ├── src/
│   │   │   ├── components/       # HabitCard, GlowMeter, ChatBubble, etc.
│   │   │   ├── pages/            # Home, Login, Dashboard, Journal, Chat, Report
│   │   │   ├── hooks/            # useHabits, useAuth, useChat
│   │   │   ├── lib/              # api.ts (fetch wrapper), auth.ts
│   │   │   ├── store/            # Zustand/global state
│   │   │   ├── types/            # local or shared TS types
│   │   │   ├── App.tsx
│   │   │   └── main.tsx
│   │   └── package.json
│   │
│   └── mobile/                   # React Native (Expo) app
│       ├── src/
│       │   ├── components/
│       │   ├── screens/          # mirrors web pages, native UI
│       │   ├── hooks/
│       │   ├── navigation/       # React Navigation setup
│       │   └── lib/
│       ├── App.tsx
│       └── package.json
│
├── server/                       # Node + Express + TS backend
│   ├── src/
│   │   ├── routes/               # auth, habits, checkins, moods, chat
│   │   ├── controllers/
│   │   ├── services/             # streak.service.ts, glowScore.service.ts, aiCoach.service.ts
│   │   ├── middleware/           # auth middleware, error handler
│   │   ├── prisma/
│   │   │   └── schema.prisma     # User, Habit, CheckIn, Mood, ChatMessage models
│   │   └── index.ts
│   └── package.json
│
├── packages/
│   └── shared/                   # Code/types shared across web, mobile, and server
│       ├── types.ts              # Habit, User, GlowScore, etc.
│       ├── glowScore.js          # Glow Score calculation logic
│       └── constants.ts
│
├── notes/
│   └── daylog.md                 # daily build log/reflections
│
├── .gitignore
├── README.md
└── package.json                  # root workspace config

## Data Models

- **User** — account info, auth credentials
- **Habit** — a trackable habit belonging to a user, tied to one of the 5 pillars
- **CheckIn** — a record of a habit being completed on a specific date
- **Mood** — a daily mood/journal entry
- **ChatMessage** — a message exchanged with the AI Coach, stored for conversation history

## How It's Being Built

This project is being built as a hands-on learning project — no tutorials, entirely through working with an LLM as a teacher/pair-programmer, across an 80-day plan covering:
1. JavaScript/TypeScript fundamentals
2. React (web frontend)
3. Node/Express/PostgreSQL (backend)
4. React Native (mobile)
5. AI Coach integration + signature features
6. Deployment

## Status

🚧 In active development — Phase 1 (JS/TS foundations).