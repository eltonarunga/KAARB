import { z } from 'zod';
import { loadCatalog } from '../data/catalog/load';

export const SubmissionRequestSchema = z.object({
  editionId: z.string().min(1),
  modelName: z.string().trim().min(1).max(120),
  modelVendor: z.string().trim().min(1).max(120).optional(),
  contactEmail: z.string().trim().email().max(200),
  notes: z.string().trim().max(4000).optional(),
  answers: z
    .array(
      z.object({
        problemNumber: z.number().int().positive(),
        text: z.string().trim().min(1).max(50_000)
      })
    )
    .min(1),
  dryRun: z.boolean().optional(),
  website: z.string().max(0).optional()
});

export type SubmissionRequest = z.infer<typeof SubmissionRequestSchema>;

export const parseSubmissionRequest = (body: unknown): SubmissionRequest => SubmissionRequestSchema.parse(body);

export const assertSubmissionFitsEdition = (request: SubmissionRequest): void => {
  const catalog = loadCatalog();
  const edition = catalog.editions.find((item) => item.id === request.editionId);
  if (!edition || edition.status !== 'published') {
    throw new Error(`Unknown or unpublished edition: ${request.editionId}`);
  }
  const seen = new Set<number>();
  for (const answer of request.answers) {
    if (answer.problemNumber > edition.problemCount) {
      throw new Error(`Problem ${answer.problemNumber} is outside edition ${edition.id}`);
    }
    if (seen.has(answer.problemNumber)) {
      throw new Error(`Duplicate answer for problem ${answer.problemNumber}`);
    }
    seen.add(answer.problemNumber);
  }
};
