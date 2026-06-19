# SANTRA AI

SANTRA AI is a startup intelligence operating system for founders and GTM teams.
It helps teams validate startup ideas, analyze competitors, generate GTM strategy,
track market signals, and execute with action plans.

## Core modules

- Startup Intelligence Scanner
- Competitor Intelligence Center
- GTM Command Center
- AI Startup Advisor
- Startup Watchlist
- Reports and workspace history

## Tech stack

- Next.js 15 + React 19 + TypeScript
- Supabase (auth, persistence, secrets vault)
- OpenAI-compatible inference providers
- Tailwind CSS + Framer Motion

## Quick start

```bash
npm install
cp .env.example .env.local
npm run env:check
npm run dev
```

Open `http://localhost:3001`.

## Scripts

- `npm run dev` - local development
- `npm run lint` - ESLint
- `npm run type-check` - TypeScript validation
- `npm run build` - production build
- `npm test` - unit/integration tests

## Testing

- Route tests: `src/app/api/**/__tests__`
- E2E smoke: `e2e/smoke.spec.ts`

## Deployment docs

- Netlify + Cloudflare: `docs/DEPLOY_NETLIFY_CLOUDFLARE.md`
- Supabase setup: `docs/SUPABASE_SETUP.md`
- OAuth setup: `docs/OAUTH_SETUP.md`

## Notes

- Local auth mode is development-only; production should use Supabase auth.
