import editionsJson from './editions.json';
import manifestJson from './manifest.json';
import modelsJson from './models.json';
import problemsJson from './problems.json';
import rubricsJson from './rubrics.json';
import runsJson from './runs.json';
import scoresJson from './scores.json';
import transcriptsJson from './transcripts.json';
import { CatalogSchema, type Catalog, type Edition, type Problem, type Rubric, type Score, type Transcript } from '../schema/catalog';
import { assertCatalogIntegrity } from '../schema/integrity';

let cachedCatalog: Catalog | null = null;

export const loadCatalog = (): Catalog => {
  if (cachedCatalog) {
    return cachedCatalog;
  }

  const parsed = CatalogSchema.parse({
    manifest: manifestJson,
    editions: editionsJson,
    problems: problemsJson,
    rubrics: rubricsJson,
    models: modelsJson,
    runs: runsJson,
    scores: scoresJson,
    transcripts: transcriptsJson
  });
  assertCatalogIntegrity(parsed);
  cachedCatalog = parsed;
  return parsed;
};

export const getEdition = (editionId: string): Edition => {
  const edition = loadCatalog().editions.find((item) => item.id === editionId);
  if (!edition) {
    throw new Error(`Unknown K-AARB edition: ${editionId}`);
  }
  return edition;
};

export const getProblemsForEdition = (editionId: string): Problem[] =>
  loadCatalog()
    .problems.filter((problem) => problem.editionId === editionId)
    .slice()
    .sort((a, b) => a.number - b.number);

export const getRubric = (rubricId: string): Rubric => {
  const rubric = loadCatalog().rubrics.find((item) => item.id === rubricId);
  if (!rubric) {
    throw new Error(`Unknown K-AARB rubric: ${rubricId}`);
  }
  return rubric;
};

export const getPublishedScoresForEdition = (editionId: string): Score[] => {
  const catalog = loadCatalog();
  const publishedRunIds = new Set(
    catalog.runs.filter((run) => run.editionId === editionId && run.status === 'published').map((run) => run.id)
  );
  return catalog.scores
    .filter((score) => score.editionId === editionId && publishedRunIds.has(score.runId))
    .slice()
    .sort((a, b) => (a.rank ?? Number.MAX_SAFE_INTEGER) - (b.rank ?? Number.MAX_SAFE_INTEGER));
};

export const getTranscriptForRun = (runId: string): Transcript | undefined =>
  loadCatalog().transcripts.find((transcript) => transcript.runId === runId);

export const getModelDisplayName = (modelId: string): string => {
  const model = loadCatalog().models.find((item) => item.id === modelId);
  if (!model) {
    throw new Error(`Unknown K-AARB model: ${modelId}`);
  }
  return model.displayName;
};
