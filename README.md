# Chaba Ta3i 🌸

Chaba Ta3i is a full-stack personal transformation platform that helps a girl track her "glow up" journey — physical, mental, emotional, spiritual, and personal growth — through daily habits, mood journaling, gamified progress, and an AI coach that gives advice based on her real data, not generic tips.

## The Core Idea

Instead of a generic habit tracker, Chaba Ta3i is built around one evolving number: the **Glow Score** — a live snapshot of a user's overall transformation, calculated from 5 pillars:

- 🏃 **Physical** — gym, water intake, sleep, skincare
- 🧠 **Mental** — journaling, screen time, mood tracking
- 💖 **Confidence** — self-care rituals, affirmations
- 🕌 **Spiritual** — prayer, dhikr, gratitude
- 📚 **Growth** — reading, learning, no-scroll streaks

Each habit a user logs feeds into one of these pillars. The pillars combine into the overall Glow Score, which levels up over time (Level 1 "Waking Up" → Level 10 "Full Bloom").

## Core Features

- **Authentication** — secure signup/login with hashed passwords (bcrypt) and JWT sessions, presented as a centered glassmorphic card with animated transitions and a password visibility toggle.
- **Landing Page** — animated hero section with floating petal decorations, feature previews, and a call-to-action, built with Framer Motion.
- **Daily Check-In** — tick off habits, log mood, write a journal entry.
- **Glow Meter** — a visual circular progress ring showing the current overall score.
- **Streaks** — real, backend-calculated consecutive-day tracking per user, recalculated automatically on each check-in.
- **XP & Levels** — every check-in awards XP; XP accumulates into levels, displayed live on the Dashboard.
- **Achievements** — unlockable badges (e.g. "7-Day Streak", "First Journal Entry", "Level 5 Reached") automatically awarded based on real activity.
- **Dashboard "Life Hub"** — a widget-based home screen: daily quote, current streak, XP/level progress, Glow Meter, and habit list, all in a glassmorphic card layout.
- **Journal** — mood picker + free-text entries, persisted per user.
- **AI Coach ("Chaba")** — a chat feature powered by a free LLM API (Groq/Llama), given the user's actual habit history, streaks, and mood trends as context, so her advice is personalized and non-generic. Full conversation history is saved and reloads on refresh.
- **Weekly Glow Report** — an auto-generated summary of the week's progress across all 5 pillars, including the user's current Glow Level.
- **Design System** — a custom "Petal Glow" pink gradient theme, glassmorphism components (`GlassCard`), animated gradient buttons with ripple effects, animated loading skeletons, and Framer Motion transitions used consistently across the app.

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| Frontend | React + Vite + TypeScript + Tailwind CSS v4 | Fast dev experience, custom design tokens via `@theme` |
| Animation | Framer Motion | Smooth, declarative animations (fades, slides, transitions) |
| State | Zustand | Lightweight global state for habits and auth |
| Backend | Node.js + Express + TypeScript (via `tsx`) | Type-safe API, runs TS directly without a build step |
| Database | PostgreSQL (Neon, free tier) + Prisma ORM | Relational data (users, habits, streaks, achievements) |
| Auth | JWT + bcrypt | Stateless, secure, industry-standard |
| AI Coach | Groq API (Llama 3.3, free tier) | Context-aware coaching using the user's real logged data, at zero cost |
| Icons | lucide-react | Clean, consistent icon set |

## Project Structure

chaba-ta3i/
├── apps/
│ └── web/ # React + Vite + TS web app
│ ├── src/
│ │ ├── components/ # HabitCard, GlassCard, GradientButton, Skeleton,
│ │ │ # FadeIn, SlideUp, FloatingPetals, widgets, etc.
│ │ ├── pages/ # Landing, Login, Dashboard, Journal, Chat, Report
│ │ ├── lib/ # api.ts (backend fetch wrapper)
│ │ ├── store/ # useHabitsStore, useAuthStore (Zustand)
│ │ ├── App.tsx
│ │ └── main.tsx
│ └── package.json
│
├── server/ # Node + Express + TS backend
│ ├── src/
│ │ ├── routes/ # auth, habits, checkins, moods, chat, reports
│ │ ├── services/ # streak, glowScore, weeklyReport, aiCoach,
│ │ │ # gamification, achievements
│ │ ├── middleware/ # auth middleware (JWT verification)
│ │ ├── scripts/ # one-off scripts (e.g. seedAchievements)
│ │ ├── prisma/
│ │ │ └── schema.prisma # User, Habit, CheckIn, Mood, ChatMessage,
│ │ │ # Achievement, UserAchievement models
│ │ └── index.ts
│ └── package.json
│
├── packages/
│ └── shared/ # Early standalone logic (glowScore.ts, streak.ts, types.ts)
│
├── notes/
│ └── daylog.md # daily build log/reflections
│
├── .gitignore
└── README.md

## Data Models

- **User** — account info, auth credentials, XP, level, current/longest streak
- **Habit** — a trackable habit belonging to a user, tied to one of the 5 pillars
- **CheckIn** — a record of a habit being completed on a specific date
- **Mood** — a daily mood/journal entry
- **ChatMessage** — a message exchanged with the AI Coach, stored for conversation history
- **Achievement** — a fixed, seeded definition of an unlockable badge
- **UserAchievement** — a join record marking that a specific user unlocked a specific achievement

## How It's Being Built

This project is being built as a hands-on learning project — no tutorials, entirely through working with an LLM as a teacher/pair-programmer. It started as a 30-day full-stack MVP (auth, habits, streaks, journal, AI coach, weekly report) and is being extended into a full premium product with a custom design system, gamification, and additional features (community, Pinterest-style boards, cycle tracking, location recommendations, mood-based media suggestions) over a longer timeline.

## Status

🚧 In active development — core MVP complete; visual redesign and gamification (XP, levels, achievements) in progress.