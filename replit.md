# Autophagy: Longevity & Anti-Aging

## Overview
A mobile-first wellness/fasting tracker web application that helps users monitor and manage their fasting sessions with a focus on autophagy levels. Premium dark-theme UI with comprehensive fasting timer, plan selection, insights, education, and profile management.

## Tech Stack
- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom dark theme
- **State Management**: Zustand with localStorage persistence
- **Routing**: Wouter (client-side)
- **Backend**: Express.js (minimal, mostly serves frontend)
- **Database**: PostgreSQL via Drizzle ORM (available but app is primarily client-side)
- **UI Components**: shadcn/ui

## Architecture
- Fully client-side fasting tracker — no API calls needed for core functionality
- All fasting data persisted in localStorage via Zustand persist middleware
- Mobile-first design (max-width 430px centered layout)
- Bottom tab navigation with 5 screens

## App Structure

### Screens (client/src/pages/)
- **Onboarding.tsx** — Safety disclaimer gate + 5-step first-launch flow (Welcome, Goal, Health Profile, Experience, Notifications)
- **Home.tsx** — Fasting dashboard with circular timer, phase tracking, quick actions
- **Plans.tsx** — 4 fasting plans + custom plan builder
- **Insights.tsx** — Statistics, streaks, weekly chart, fasting history
- **Learn.tsx** — Educational articles about autophagy and fasting
- **Profile.tsx** — User settings, goals, notifications, data export/clear

### State (client/src/store/)
- **fastingStore.ts** — Zustand store with all app state (profile incl. health profile, active fast, completed fasts, plans, checklist). Uses persist middleware v2 with migration for backward compatibility.

### Components (client/src/components/fasting/)
- **CircularTimer.tsx** — SVG-based circular progress ring
- **PhaseTimeline.tsx** — Vertical timeline of fasting phases

### Color Palette
- Background Primary: #0A0E1A
- Background Secondary: #131829
- Background Tertiary: #1C2237
- Accent Primary: #00E5A0 (green)
- Accent Secondary: #7B61FF (purple)
- Accent Warning: #FFB800 (amber)
- Accent Danger: #FF4757 (red)

## Key Features
- Real-time fasting timer with phase tracking (7 autophagy phases)
- 4 built-in fasting plans (Mild, Moderate, Strong, Professional)
- Custom plan builder
- Water, electrolyte, and coffee intake logging during fasts
- Mood and symptom logging during fasts
- "Break your fast gently" guidance (duration-based advice when ending a fast)
- Fasting history with detailed stats
- 20+ educational articles about autophagy and fasting
- Data export (JSON)
- Health profile collection (body type, medical conditions, medications, activity level, diet)
- High-risk condition warnings (diabetes, kidney disease, eating disorders)
- Medical safety disclaimers throughout

## Development
- Run: `npm run dev` (starts both Express backend and Vite frontend on port 5000)
- Build: `npm run build`
