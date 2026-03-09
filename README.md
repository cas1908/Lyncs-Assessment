# Event Countdown

A countdown tracker for events that matter. Built with Next.js and TypeScript.

**Live demo:** [Orbit](https://lyncs-assessment-omega.vercel.app/) ·

---

## What I Built

A clean dashboard where you create countdown timers for any event — birthdays, deadlines, launches. Cards tick down in real time and shift visually as the date approaches.

**Features:**
- Create events with a name, date/time, optional description, and accent color
- Live ticking countdowns (days / hours / minutes / seconds)
- Urgency tiers (Critical → Soon → Upcoming → Distant) with automatic sorting
- Past events preserved and dimmed, showing elapsed time
- Progress bar on near-term cards
- Two-tap delete confirmation
- Persists via `localStorage`

---

## Choices I Made

- **No UI library** — all styling is hand-written CSS for full control over the visual language
- **Auto-sort by urgency** — cards rank themselves so the most pressing events always surface to the top
- **One custom hook** (`useCountdowns`) handles all state and persistence; components are purely presentational

---

## What I'd Improve

- Sorting/pinning control for users who want manual ordering
- Browser notifications as events approach
- Unit tests for the time math utilities

---

## Stack

Next.js 15 · TypeScript · CSS custom properties · localStorage

## Running Locally

```bash
npm install
npm run dev
```
