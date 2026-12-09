# Placement Gaming Arena – Cognitive Practice Platform

A modern, interactive cognitive assessment and gaming practice platform built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Recharts**, and **Lucide React**. Designed for candidates preparing for placement cognitive gaming rounds.

## Features
- **6 Cognitive Games**:
  1. **Grid Challenge** – Visual memory & position recall
  2. **Inductive Reasoning** – Pattern & sequence recognition
  3. **Geo-Sudo** – Deductive symbol Sudoku (4×4 & 6×6)
  4. **Motion Challenge** – Spatial object tracking
  5. **Switch Challenge** – Logical state switching
  6. **Digit Challenge** – Numerical reasoning & speed
- **Dynamic Adaptive Difficulty**: Automatically adjusts difficulty every 5 questions based on accuracy (`>= 80%` up, `50–79%` maintain, `< 50%` down).
- **100% Frontend**: No backend, no database, no login required. All progress, scores, streaks, and achievements are persisted in `localStorage`.
- **Analytics & History**: Interactive Recharts visualizations, strongest/weakest game insights, and achievement badges.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Vercel will auto-detect **Vite** (`npm run build`, output directory `dist`).
4. `vercel.json` is included for SPA client-side routing fallback.
