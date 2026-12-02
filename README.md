# MediCare Hastanesi

Hospital management system with the **MediAsistan** AI assistant, for a fictional private
hospital in Ataşehir, Istanbul. Turkish by default, with English and Arabic (right-to-left).

> MediCare Hastanesi is a fictional demo project, not a real healthcare provider.
> Production data must be stored on servers inside Türkiye (KVKK, Law No. 6698).

The full bilingual (English + Turkish) README with API docs and screenshots comes in phase 6.
Plan, decisions and status: [`docs/PLAN.md`](docs/PLAN.md).

## Quick start (development)

Requirements: Node.js 22.12+ and pnpm 11. On this PC the portable Node in `C:\Dev\tools\node`
is used automatically by the start script.

```bash
pnpm install
pnpm dev            # API on http://localhost:4000, web app on http://localhost:5173
```

On Windows you can also double-click `scripts\start-dev.cmd`.

## Checks

```bash
pnpm check          # ESLint, TypeScript, unit tests (Vitest), Prettier
pnpm test:e2e       # Playwright + axe: every route in TR/EN/AR, light/dark, desktop/phone
```

`pnpm test:e2e` builds the client, serves it with `vite preview` on :4173 and starts the API on
:4000. It uses the installed Google Chrome, so no browser download is needed.

## Layout

| Folder    | What it is                                                                                       |
| --------- | ------------------------------------------------------------------------------------------------ |
| `client/` | React 19 + Vite + TypeScript, Tailwind 4 + shadcn/ui, Motion, i18next (tr/en/ar), TanStack Query |
| `server/` | Express 5 + TypeScript REST API; Prisma schema in `server/prisma/schema.prisma`                  |
| `shared/` | Code both sides use: T.C. Kimlik No checksum, +90 phones, ₺ in kuruş, Istanbul dates, roles      |
| `docs/`   | Plan, schema review page (`blueprint.html`), screenshots per phase                               |
