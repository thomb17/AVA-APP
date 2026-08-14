# AVA Coach

Plateforme coach multi-wearable independante pour coachs sportifs endurance (running / cyclisme / triathlon). IA conversationnelle memoire longue + insights contextualises. Alternative TrainingPeaks post-rachat Garmin (22/07/2026).

> **Statut** : MVP-1 en cours de scaffolding — deadline fin novembre 2026.
> **Structure juridique** : SARL JARVIS Monaco.
> **Domaine** : `myava.health`.

---

## Quickstart

```bash
# Installer les deps (scripts postinstall autorises pour builds natifs)
pnpm install --ignore-scripts=false

# Copier les variables d'env et remplir les valeurs
cp .env.example .env.local
# Editer .env.local avec ANTHROPIC_API_KEY, SUPABASE_*, TERRA_*

# Dev
pnpm dev              # http://localhost:3000

# Verifications
pnpm typecheck        # tsc --noEmit
pnpm lint             # biome check
pnpm format           # biome format --write
pnpm test             # vitest run (unit)
pnpm test:e2e         # playwright (necessite `npx playwright install chromium` une fois)
pnpm check            # typecheck + lint + test

# Build production
pnpm build
pnpm start
```

## Stack

| Couche | Choix | Version |
|---|---|---|
| Framework | Next.js (App Router, Turbopack, React Compiler) | 16.3.1 |
| UI | React 19 + Tailwind v4 CSS-first + shadcn (base-nova) | 19.2.8 / 4.3.3 |
| Type-safety | TypeScript strict (noUncheckedIndexedAccess) | 5.9.3 |
| Lint / Format | Biome v2 | 2.5.8 |
| Tests unit | Vitest + Testing Library + jsdom | 4.1.10 |
| Tests e2e | Playwright | 1.62.1 |
| Auth | Supabase Auth (`@supabase/ssr`) | a venir PHASE 4 |
| DB | PostgreSQL 16 + Drizzle ORM + pgvector HNSW | a venir PHASE 5 |
| Hosting | Supabase EU (Frankfurt) + Vercel (cdg1 Paris) | a venir |
| IA | Anthropic Claude Haiku 4.5 (default) / Sonnet 4.6 (escalate) | a venir PHASE 4 |
| Wearables | Terra API (Garmin/Strava/Wahoo/Polar) + Garmin direct | a venir PHASE 6 |
| Monitoring | Sentry + PostHog EU | a venir PHASE 10 |

## Structure

```
src/
  app/
    (marketing)/          # Landing publique
      page.tsx            # Homepage AVA
      tarifs/
      comparatif-trainingpeaks/
    (app)/                # Zone privee (auth required)
      chat/
      dashboard/
    (auth)/login/
    api/
      chat/               # Streaming Anthropic
      auth/callback/
      import-garmin-csv/  # Bootstrap manuel
      webhooks/terra/
    og/                   # OG images @vercel/og
    proxy.ts              # ex-middleware Next 16
    layout.tsx
    globals.css
  components/
    ui/                   # shadcn primitives
    marketing/            # Landing components
    chat/                 # ChatBubble, etc.
    ava/                  # Domain-specific (InsightCard, WearableStatus)
  lib/
    ai/prompts/           # System prompts LLM
    auth/                 # Supabase helpers
    db/                   # Drizzle schema + client
    adapters/             # Wearable normalization
    supabase/             # Clients (browser, server, service-role)
    memory/               # pgvector retrieval + consolidation
    utils/
  types/
tests/
  unit/
  e2e/
```

## Roadmap synthese

- **PHASE 1** — Scaffolding (fait)
- **PHASE 2** — Design system Clinical Calm + composants
- **PHASE 3** — Landings v0.1 (home + tarifs + comparatif TP)
- **PHASE 4** — Auth Supabase + POC chat streaming Anthropic
- **PHASE 5** — DB Supabase EU + schema Drizzle + RLS multi-tenant
- **PHASE 6** — Ingestion Terra API (webhooks Garmin/Strava)
- **PHASE 7** — Memoire longue pgvector + extraction faits
- **PHASE 8** — Dashboard + checkin matin + insights quotidiens
- **PHASE 9** — Coach view multi-athlete
- **PHASE 10** — Guardrails safety 7 couches + monitoring
- **PHASE 11** — Beta 5 coachs FR endurance
- **PHASE 12** — Launch prep (novembre 2026)

Detail complet : `../plan/PLAN.md`, `../master-plan/00-MASTER-PLAN.md`.

## Conventions

- **App Router only** (pas Pages Router)
- **`proxy.ts`** au lieu de `middleware.ts` (Next 16 rename)
- **`motion`** au lieu de `framer-motion`
- **`sonner`** au lieu de shadcn `toast`
- React 19 : ref via props (pas de `forwardRef`)
- `pnpm install --ignore-scripts=false` obligatoire (setup supply-chain JARVIS 05-2026)

## Wording bien-etre strict

Mots bannis (output IA + copy landing) : `diagnostic`, `traitement`, `prevention maladie`, `tension`, `glycemie`, `trouble sommeil`, `apnee`, `depression`, `clinique`, `medical`, `therapeutique`.

Verification CI a venir en PHASE 10.

## Licence

Proprietaire — SARL JARVIS, Monaco. Tous droits reserves.
