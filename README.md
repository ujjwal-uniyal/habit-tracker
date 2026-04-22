# Habit Tracker

A small React + TypeScript web app for tracking daily habits. Add habits, mark them done each day, and watch a streak grow on consecutive days (it resets if a day is skipped). Data persists to a local fake REST API so your state survives a refresh.

## Features

- **Add / delete habits** with inline empty-name and case-insensitive duplicate validation.
- **Mark done / undo** per day. Toggling again on the same day reverts the streak by one.
- **Streak logic** — `+1` on consecutive days, resets to `1` after a gap, never double-counts within a day.
- **Daily rollover** on app load — yesterday's "done" habits are reset to pending; multi-day gaps also clear the streak.
- **Search + filter** habits by name and by All / Done / Pending.
- **Stats panel** — total habits, completed today, best streak.
- **Detail route** at `/habits/:id` for a per-habit view.
- **Animations** via Framer Motion — list enter/exit, active-filter pill (`layoutId`), page transitions, shake-on-error.
- **Design system** — three-layer CSS tokens (primitive → semantic → component), calm indigo primary, fire-orange streak accent, strong success affordance on completion. See [design-system.md](./design-system.md).

## Stack

| Concern          | Tool                                |
|------------------|-------------------------------------|
| UI               | React 19 + TypeScript (strict)      |
| Build / dev      | Vite 8                              |
| Styling          | Tailwind CSS 3 + CSS variables      |
| Animation        | Framer Motion 12                    |
| Routing          | React Router 7                      |
| Fake API         | json-server 1 (reads/writes `db.json`) |
| Process runner   | concurrently                        |
| Tests            | Vitest + Testing Library + jsdom    |

## Project layout

```
habit-tracker/
├── db.json                       # json-server seed + live DB
├── design-system.md              # token taxonomy + UX checklist
├── src/
│   ├── components/               # HabitForm, HabitSearch, HabitStats, HabitList, HabitItem
│   ├── pages/                    # HomePage, HabitDetailPage
│   ├── routes/AppRoutes.tsx      # react-router routes + page transitions
│   ├── services/habitService.ts  # fetch layer + streak math (pure, testable)
│   ├── models/habitModel.ts      # Habit interface
│   ├── styles/tokens.css         # design tokens (primitive/semantic/component)
│   ├── test/setup.ts             # Vitest + Testing Library setup
│   ├── App.tsx
│   └── main.tsx
└── index.html
```

## Prerequisites

- Node.js 20+ and npm.

## Install

```bash
npm install
```

## Run in development

Start the Vite dev server **and** the json-server fake API together:

```bash
npm run dev:all
```

- Vite on [http://localhost:5173](http://localhost:5173)
- json-server on [http://localhost:3001](http://localhost:3001) — routes: `GET/POST /habits`, `GET/PUT/DELETE /habits/:id`

If you prefer separate terminals:

```bash
npm run api    # json-server on :3001
npm run dev    # vite on :5173
```

### Is the API a mock?

No — it's a real local HTTP server (`json-server`) backed by [db.json](./db.json). The app talks to it over `fetch`; json-server writes mutations back to the file, which is why data survives a refresh. There is no backend code — json-server derives the REST routes from the JSON shape.

## Test

```bash
npm test            # run once
npm run test:watch  # watch mode
npm run test:ui     # Vitest UI
```

The suite covers:

- **Streak math** — new habit, consecutive-day increment, skipped-day reset, same-day un-toggle, floor at 0.
- **Daily rollover** — today / yesterday / multi-day-gap branches.
- **Components** — form validation, search + filter, stats totals, item affordances and callbacks.

## Build

```bash
npm run build   # tsc -b && vite build
npm run preview # preview the production build locally
```

## Lint

```bash
npm run lint
```

## Data model

`db.json` stores a single `habits` array. Each habit looks like:

```ts
interface Habit {
  id: string;                    // assigned by json-server
  name: string;
  completed: boolean;
  streak: number;
  lastCompletedDate: string | null; // ISO yyyy-mm-dd (local)
}
```

To reset to an empty state, stop the API, edit `db.json`, and restart.
