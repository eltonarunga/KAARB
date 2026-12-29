import { z } from 'zod';

export const CATALOG_SCHEMA_VERSION = '1.0.0';

export const IdSchema = z
  .string()
  .min(1)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'IDs must be lowercase kebab-case');

export const RouteSchema = z
  .string()
  .regex(/^\/[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Routes must be hash-router paths such as /q4-2026');

export const EditionStatusSchema = z.enum(['draft', 'published', 'archived']);
export const RunStatusSchema = z.enum(['pending', 'graded', 'published', 'withdrawn']);
export const GradingMethodSchema = z.enum(['human-blind', 'human-review']);
export const TranscriptRendererSchema = z.enum(['legacy-page', 'catalog']);
export const ProblemFormatSchema = z.enum(['structured', 'prompt']);
export const RubricKindSchema = z.enum(['pass-fail', 'weighted']);

export const ManifestSchema = z.object({
  schemaVersion: z.literal(CATALOG_SCHEMA_VERSION),
  catalogId: IdSchema,
  title: z.string().min(1),
  description: z.string().min(1),
  currentEditionId: IdSchema,
  publishedEditionIds: z.array(IdSchema).min(1)
});

export const EditionSchema = z.object({
  id: IdSchema,
  slug: IdSchema,
  version: z.string().min(1),
  quarter: z.enum(['Q1', 'Q2', 'Q3', 'Q4']),
  year: z.number().int().gte(2026),
  title: z.string().min(1),
  shortTitle: z.string().min(1),
  status: EditionStatusSchema,
  problemCount: z.number().int().positive(),
  rubricId: IdSchema,
  examRoute: RouteSchema,
  resultsRoute: RouteSchema,
  thesis: z.string().min(1),
  instructions: z.string().min(1),
  temporalRule: z.string().min(1).optional(),
  zeroPartialCredit: z.boolean(),
  notes: z.string().min(1).optional()
});

export const ProblemSchema = z
  .object({
    id: IdSchema,
    editionId: IdSchema,
    number: z.number().int().positive(),
    title: z.string().min(1),
    format: ProblemFormatSchema,
    context: z.string().min(1).optional(),
    task: z.string().min(1).optional(),
    constraint: z.string().min(1).optional(),
    formulaHighlight: z.string().min(1).optional(),
    content: z.string().min(1).optional()
  })
  .superRefine((problem, ctx) => {
    if (problem.format === 'structured') {
      if (!problem.context || !problem.task || !problem.constraint) {
        ctx.addIssue({
          code: 'custom',
          message: `Structured problem ${problem.id} requires context, task and constraint`
        });
      }
    }
    if (problem.format === 'prompt' && !problem.content) {
      ctx.addIssue({
        code: 'custom',
        message: `Prompt problem ${problem.id} requires content`
      });
    }
  });

export const RubricDimensionSchema = z.object({
  id: IdSchema,
  name: z.string().min(1),
  weight: z.number().positive()
});

export const RubricSchema = z.object({
  id: IdSchema,
  version: z.string().min(1),
  kind: RubricKindSchema,
  title: z.string().min(1),
  maxScore: z.literal(100),
  zeroPartialCredit: z.boolean(),
  dimensions: z.array(RubricDimensionSchema).min(1),
  hardFailCriteria: z.array(z.string().min(1)).min(1)
});

export const ModelSchema = z.object({
  id: IdSchema,
  displayName: z.string().min(1),
  vendor: z.string().min(1).optional()
});

export const RunSchema = z.object({
  id: IdSchema,
  editionId: IdSchema,
  modelId: IdSchema,
  status: RunStatusSchema,
  gradedBlind: z.boolean(),
  transcriptId: IdSchema.optional()
});

export const ScoreSnippetSchema = z.object({
  problemNumber: z.number().int().positive(),
  text: z.string().min(1)
});

export const ScoreSchema = z.object({
  id: IdSchema,
  runId: IdSchema,
  editionId: IdSchema,
  modelId: IdSchema,
  overallPercent: z.number().min(0).max(100),
  note: z.string().min(1),
  rank: z.number().int().positive().optional(),
  gradingMethod: GradingMethodSchema,
  snippets: z.array(ScoreSnippetSchema)
});

export const TranscriptSchema = z.object({
  id: IdSchema,
  runId: IdSchema,
  editionId: IdSchema,
  modelId: IdSchema,
  route: RouteSchema,
  aliases: z.array(RouteSchema),
  title: z.string().min(1),
  published: z.boolean(),
  renderer: TranscriptRendererSchema
});

export const CatalogSchema = z.object({
  manifest: ManifestSchema,
  editions: z.array(EditionSchema).min(1),
  problems: z.array(ProblemSchema).min(1),
  rubrics: z.array(RubricSchema).min(1),
  models: z.array(ModelSchema),
  runs: z.array(RunSchema),
  scores: z.array(ScoreSchema),
  transcripts: z.array(TranscriptSchema)
});

export type CatalogManifest = z.infer<typeof ManifestSchema>;
export type Edition = z.infer<typeof EditionSchema>;
export type Problem = z.infer<typeof ProblemSchema>;
export type Rubric = z.infer<typeof RubricSchema>;
export type Model = z.infer<typeof ModelSchema>;
export type Run = z.infer<typeof RunSchema>;
export type Score = z.infer<typeof ScoreSchema>;
export type Transcript = z.infer<typeof TranscriptSchema>;
export type Catalog = z.infer<typeof CatalogSchema>;
