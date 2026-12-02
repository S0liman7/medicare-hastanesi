# MediCare Hastanesi: plan and status

The spec is the user's 10-section brief (2026-12-02): a hospital management system for a
private hospital in Istanbul, with the MediAsistan AI chat. Work goes in 6 phases, and each
phase is shown to the user before the next one starts.

## Status

- **2026-12-02:** folder structure, database schema and the 7 defaults below were
  **approved** ("approved").
- **2026-12-02: Phase 1 done, waiting for the user's review before phase 2.**
  - Checks: `pnpm check` green (lint, typecheck, 72 unit tests: 18 shared, 9 server, 45 client)
    and `pnpm test:e2e` green (81 passed; 9 desktop-only interaction tests are skipped on the
    phone project by design).
  - Screenshots: `docs/screenshots/phase-1/` (home, design system, login placeholder in
    tr/en/ar, light/dark, desktop/phone; plus MediAsistan panel and Ctrl+K palette).
  - On GitHub since 2026-12-02: public repo `S0liman7/medicare-hastanesi`, branch `main`.
  - `scripts\start-dev.cmd` opens the browser only once the API and the site answer
    (`scripts/open-when-ready.mjs`).

## Approved decisions

| Topic                                 | Decision                                                                                                                                                                  |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Front-end versions (changes the spec) | React 19, React Router 8, Tailwind 4, Vite 8, `motion` (Framer Motion's current package)                                                                                  |
| Back-end versions                     | Express 5, Prisma 7.10 (8 is RC), TypeScript 6.0.3 (typescript-eslint not on 7), Vitest + Supertest, pnpm workspaces                                                      |
| Database on this PC                   | PostgreSQL 17 via winget (no PostgreSQL or Docker installed; 8 GB RAM; Smart App Control on). Install at the start of phase 2. `docker-compose.yml` still delivered later |
| Encryption                            | AES-256-GCM in the app for identity numbers, clinical text, lab values, files, chat; codes, flags and statuses readable                                                   |
| Roles                                 | 4 spec roles; doctors enter lab results, admins run pharmacy stock; string permissions in `shared/src/roles.ts`                                                           |
| Seed (changes the spec)               | 10 departments (9 polyclinics + Acil), 10 doctors, 30 patients, 81 provinces + districts, holidays 2026–2028, ~400 ICD-10 codes, fictional insurers, SGK as text          |
| MediAsistan                           | Messages API with the tool loop on our server, `claude-sonnet-5-5`, SSE streaming, confirm cards (AssistantAction) for book/cancel, server-side emergency check, fallback |

Other defaults taken in phase 1 (tell the user if asked):

- Turkish number and date formats (`1.250,00 ₺`, `DD.MM.YYYY`, 24 h) in **every** interface
  language, as the spec says "apply everywhere"; month and weekday names follow the language.
- Turkish URL slugs in every language: `/tasarim`, `/giris`, `/randevu`, `/kvkk`, …
- Fonts are self-hosted (Fontsource), not loaded from Google, so no visitor IP goes to Google.
- The OpenStreetMap embed loads only after a click, with a notice that OSM receives the IP.
- Hospital address, phone (`+90 216 555 01 00`) and e-mail (`iletisim@medicare.example`) are
  demo values; the footer says the hospital is fictional.

## What phase 1 contains

- `shared/`: T.C. Kimlik No checksum + masking + test-number generator, +90 mobile
  normalisation/formatting/masking, kuruş money (`formatTry`, `parseTry`, `kdvOf`), Istanbul
  dates, Turkish case folding / search / collation (`foldTr`, `matchesSearch`, `sortTr`),
  locales, roles → permissions, public API response types.
- `server/`: Express 5 app (helmet, CORS for the client origin only, JSON limit, pino with
  PII redaction, request ids, JSON errors, rate limit on public routes, Zod-checked env),
  `GET /api/v1/health` and `/api/v1/public/{departments,doctors,insurers,hospital}`.
  Phase 1 serves the seed data files in `server/prisma/seed/data/`; phase 2 swaps the service
  functions for Prisma queries with the same types.
- `client/`: design tokens (light/dark, WCAG AA checked by `tokens.test.ts`), shadcn/ui
  components converted to logical (RTL-safe) classes, i18next tr/en/ar (key parity, plurals,
  arrays and the spec's exact safety texts checked by `i18n.test.ts`, plus an RTL class scan),
  pre-paint language/theme script, layout (112 bar, sticky header, mobile sheet, footer), Ctrl+K
  palette, MediAsistan launcher shell, landing page, `/tasarim` design system page,
  placeholders for routes of later phases, 404.

## How to run

```bash
cd C:\Dev\medicare-hastanesi
export PATH="/c/Dev/tools/node:$PATH"   # Git Bash; or double-click scripts\start-dev.cmd
pnpm install
pnpm dev                                # API :4000, web :5173 (Vite proxies /api)
pnpm check
pnpm test:e2e                           # builds, preview :4173 + API :4000, installed Chrome
node client/scripts/screenshots.mjs http://localhost:5173 docs/screenshots/phase-N / /tasarim
```

Gotchas found in phase 1:

- shadcn CLI 4.23 wrote `import { cn } from "cn"` and added the unrelated npm packages `cn`
  and `next-themes`; both were removed and the imports point to `@/lib/utils`. Check after
  every `shadcn add`, and convert new components to logical classes (the RTL test fails
  otherwise).
- In Git Bash, pass `MSYS_NO_PATHCONV=1` when a Node script gets a route like `/` or a path
  argument, and give output paths as `C:/...`, not `/c/...` (Node turns `/c/x` into `C:\c\x`).
- Scroll-triggered reveals: full-page screenshots and axe runs must scroll through the page
  first (`scrollThrough` in `client/e2e/helpers.ts`).
- The scrolled header must stay ≥ 90 % opaque; at 72 % "glass" the muted tagline failed
  contrast over content passing behind it.
- i18n types come from `tr.json`; arrays need `t(key, { returnObjects: true })`.

## Next: phase 2

Auth (T.C. Kimlik No or e-mail + password, SMS OTP, forgot password), RBAC middleware, KVKK
Aydınlatma Metni + separate consents at signup, Prisma migrations (with the SQL extras listed
in the schema header), field encryption extension, seed (30 patients, holidays, ICD-10,
provinces + districts), audit log middleware. First step: install PostgreSQL 17 with winget.

## Phases

1. Setup, design system, i18n (TR/EN/AR), landing page — **done 2026-12-02**
2. Auth (T.C. Kimlik + SMS OTP) + RBAC + KVKK consent + database schema + seed data
3. Patient and doctor dashboards, appointments
4. Records, e-Reçete, lab, pharmacy, beds, billing with SGK/private split
5. MediAsistan: tools, streaming, safety rules
6. Admin analytics, notifications, mock e-Nabız/MHRS, tests, polish, README (EN + TR)
