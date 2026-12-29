# K-AARB data model

The published benchmark catalog is the single source of truth for editions, problems, rubrics, models, runs, scores and transcript routes.

## Layout

- `data/schema/catalog.ts` defines the Zod schemas and TypeScript types.
- `data/schema/integrity.ts` checks foreign keys, numbering, rubric weights, published-run completeness and route registration.
- `data/catalog/*.json` stores the catalog records.
- `data/catalog/load.ts` parses and validates the catalog at module load.
- `scripts/validate-catalog.ts` is the build-time check used by `npm run validate:data`.

`schemaVersion` is currently `1.0.0`. A breaking catalog change must bump that version and update the Zod schemas in the same change.

## Records

| Record | Purpose |
| --- | --- |
| Edition | A published or draft sitting such as Q4 2026 / K-AARB v2.1 |
| Problem | One exam item belonging to an edition |
| Rubric | Scoring dimensions, weights and hard-fail rules |
| Model | The evaluated system as named on a leaderboard |
| Run | One model attempt at one edition |
| Score | Human-graded result for a run, including published snippets |
| Transcript | Public route for the full response script |

Scores use `gradingMethod` of `human-blind` or `human-review`. Assisted machine pre-grades are not catalog scores.

## Integrity rules

- IDs are unique lowercase kebab-case values.
- Each edition's problems are numbered contiguously from 1 and match `problemCount`.
- Weighted rubric dimensions sum to 100.
- Published runs have a score and a transcript.
- Transcript routes and aliases must exist in `App.tsx`.
- Q4 2026 currently has problems and a rubric, and no published runs.

## Editing

Edit the JSON files under `data/catalog/`. Then run:

```bash
npm run validate:data
```

The exam pages read through adapters in `data/kaarbExamData.ts`, `data/kaarbQ4ExamData.ts` and `data/publishedResults.ts`. Full transcript page bodies remain in `pages/*ExamResponse.tsx` and are indexed by the transcript records.
