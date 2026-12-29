# K-AARB backend

The site remains a publishing surface. It does not run evaluated models. The backend adds a read-only JSON API and a submission intake that stores pending records only.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Liveness and storage mode |
| GET | `/api/v1/catalog` | Manifest, editions and rubrics |
| GET | `/api/v1/editions` | Edition list |
| GET | `/api/v1/editions/:editionId` | Edition, problems and rubric |
| GET | `/api/v1/editions/:editionId/results` | Published human-graded results |
| GET | `/api/v1/transcripts/:transcriptId` | Published transcript index record |
| POST | `/api/v1/submissions` | Validate and store a pending submission |
| POST | `/api/v1/pregrade` | Optional Gemini helper, disabled by default |

Pending submissions are not listed or published by the API.

## Submission intake

`POST /api/v1/submissions` requires `editionId`, `modelName`, `contactEmail` and at least one answer. Set `dryRun: true` to validate without storing.

Successful stored submissions return HTTP 202 with `status: "pending"` and `published: false`. Nothing in this path writes catalog scores or transcript pages.

Rate limiting uses a hash of the client IP. Defaults are 5 submissions per 10 minutes.

## Storage

Storage is selected with `KAARB_STORAGE`:

- `memory` (default): process memory, suitable for local development and CI. Records disappear when the function instance recycles.
- `postgres`: durable store. Set `DATABASE_URL` or `KAARB_DATABASE_URL`.

Supabase Postgres is the default durable option. Apply `db/schema.sql`, then set the database URL from the Supabase connection string. Keep the table closed to the anonymous key. The serverless function uses the privileged database URL.

## Assisted pre-grading

Gemini through Google AI Studio is optional and off unless `KAARB_PREGRADE_ENABLED=true` and `GEMINI_API_KEY` is set. The helper returns notes labelled `assisted-pregrade-not-official`. It never writes an official score and never replaces blind human grading.

## Local API

```bash
npm run dev:api
```

The Vite dev server proxies `/api` to `http://127.0.0.1:3001`. Playwright starts both servers for the Q4 exam smoke test and the submission dry run.

On Vercel, `npm run build` bundles the handler to `api/index.js`. `vercel.json` rewrites every `/api/*` path to that function because non-Next catch-all filenames only match a single path segment.

Copy `.env.example` for the supported environment variables. Do not commit a filled `.env` file.
