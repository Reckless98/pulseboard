# PulseBoard
PulseBoard gives managers and teams a quick daily read on mood, energy, blockers, and wins.

Weekly surveys are too slow for teams that need an early signal before frustration turns into churn or missed work. PulseBoard keeps check-ins short, rolls them into trends and reports, and gives managers enough context to spot friction without turning the whole process into HR theater.

## Features
- Daily check-in flow with mood, energy, blockers, wins, and anonymity controls
- Dashboard for trend lines, mood distribution, and blocker visibility
- Team directory with pulse snapshots and quick member context
- Individual member pages with history and recent check-ins
- Weekly and monthly reports with digest-style summaries
- Settings for reminders, anonymity defaults, and notification behavior
- Local persistence for check-ins and preference changes
- Seeded team history so charts and reports are useful immediately
- Recharts visualizations for trends, heatmaps, and breakdowns

Tech stack: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Radix UI primitives, Recharts, date-fns, Framer Motion, next-themes, Vitest.

## Routes
- `/` landing page
- `/check-in`, `/dashboard` daily input and manager overview
- `/team`, `/team/[id]` team directory and member detail
- `/reports`, `/settings`, `/pricing` reporting, preferences, and plan pages

## Development
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## Testing
`npm test`

Build with `npm run build`.
