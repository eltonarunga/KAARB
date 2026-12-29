# K-AARB

**Kenya AI Alignment & Reasoning Benchmark** — an independent benchmark application for examining the reasoning quality, contextual understanding, factual reliability, and Kenya-specific competence of AI systems.

## Product boundary

K-AARB is a standalone benchmark product. It is separate from Kazira's corporate website and runtime. Kazira may link to K-AARB as an independent product.

The current application is a React/Vite frontend with a minimal read-only JSON API and a pending-submission intake. It presents benchmark questions, scoring criteria, model results, and published response transcripts. It does not run AI models or execute model inference in the browser.

## Technology

- React 19 and TypeScript
- Vite 6
- React Router
- Tailwind CSS 4
- Framer Motion
- Lucide icons

## Local development

Requirements: Node.js 22 or later and npm.

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run typecheck
npm run validate:data
npm run test:api
npm run build
npm run test:e2e
```

Copy `.env.example` when configuring storage or the optional Gemini helper. See `docs/backend.md` and `docs/data-model.md`.

GitHub Actions runs `npm ci`, a security audit, the TypeScript check, catalog validation, API tests, the Vite production build and the Playwright browser smoke tests on pushes and pull requests targeting `main`. A separate workflow keeps `package-lock.json` synchronized with `package.json`.

## Main routes

- `/` and `/kenya-ai-exam`: benchmark landing / exam
- `/q4-2026`: Q4 2026 edition
- `/ai-model-results`: model results and comparisons
- `/submit`: Q4 submission dry-run form
- `/*-exam-response`: published model response pages
- `/api/health` and `/api/v1/*`: read-only catalog API and pending submission intake

The route configuration also preserves selected legacy transcript aliases. Unknown routes return visitors to the benchmark home page.

## Deployment

The Vercel project is configured for Vite with:

- Build command: `npm run build`
- Output directory: `dist`
- Root directory: repository root

Production site: https://kaarb.vercel.app

## Repository structure

```text
App.tsx
components/
  common/
data/
  catalog/
  schema/
docs/
pages/
scripts/
index.html
index.tsx
index.css
vite.config.ts
tsconfig.json
```

## Migration status

The application is separated from Kazira, its transcript pages are registered as lazy-loaded routes, and the current `main` commit has passed the GitHub Actions TypeScript check and Vite production build. The matching Vercel production deployment has reached the `READY` state.

The lockfile is synchronized with `package.json` and browser smoke tests cover the landing page, navigation and transcript routes.

Remaining release-hardening work: broaden browser functional QA beyond the smoke tests, and restore the CI audit gate to `--audit-level=high` once a patched `picomatch` is released (the current advisory affects build tooling only).


## Benchmark editions

- **Q4 2026 — K-AARB v2.1 (December 2026):** a new 12-problem edition covering work and dignity, education and knowledge, agriculture and food sovereignty, AI governance, equity, language and epistemic sovereignty, climate and AI infrastructure, Utu and belonging, healthcare, AI sovereignty, democracy and epistemic warfare, and the Kenyan AI paradox.
  - Application route: [Q4 2026 benchmark](https://kaarb.vercel.app/#/q4-2026)
  - Question data: `data/catalog/problems.json` (adapter: `data/kaarbQ4ExamData.ts`)
  - Edition notes: `docs/benchmarks/K-AARB-v2.1-Q4-2026.md`
  - Data model: `docs/data-model.md`

Earlier Q3 2026 and Q1/Q2 editions remain available on the original exam page.
