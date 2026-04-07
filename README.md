# PulseBoard

PulseBoard is a portfolio web app for remote and hybrid teams that want a quick daily read on mood, energy, blockers, and small wins.

It is shaped like a real people-ops product: fast daily check-ins, a manager dashboard, team sentiment heatmaps, blocker tracking, anonymous mode, and weekly/monthly reports.

Tech stack: Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui patterns, Framer Motion, Recharts, next-themes, Lucide icons, Vitest.

## What’s inside

- Landing page with product pitch, use cases, and social-proof style mockups
- Daily check-in flow with energy slider, mood picker, optional blocker/wins text, and anonymous toggle
- Manager dashboard with pulse trends, mood distribution, blocker feed, and team heatmap
- Team directory with avatar cards, mood dots, and pulse sparklines
- Individual member pages with pulse history, recent check-ins, and blocker context
- Weekly and monthly report views with digest cards and exportable text summaries
- Settings page for check-in timing, anonymity defaults, and notification preferences
- Pricing page with free, startup, and enterprise tiers

## Demo data

- 9 teammates with realistic roles, time zones, and avatar seeds
- 30 days of deterministic check-in history
- Local browser storage for demo check-ins and settings changes
- Anonymous entries still count toward trends while hiding names in the blocker feed

## Design notes

- Warm neutral palette with amber/orange accents
- Rounded surfaces, soft shadows, and emoji as a first-class signal
- Friendly tone without sliding into toy-like UI
- Dark mode supported through `next-themes`

## Routes

- `/`
- `/check-in`
- `/dashboard`
- `/team`
- `/team/[id]`
- `/reports`
- `/settings`
- `/pricing`

## Development

`npm install`
`npm run lint`
`npm test`
`npm run build`

## Verification

- Utility and data helpers are covered with Vitest
- CI runs install, lint, test, and build on every push and pull request
- Route-level metadata is set across the app, including dynamic team member pages
- App icons are generated with a PulseBoard brand mark in the App Router

## License

MIT
