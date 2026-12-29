import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCatalog } from '../data/catalog/load';
import { collectIntegrityIssues } from '../data/schema/integrity';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const registeredRoutes = (): string[] => {
  const appSource = readFileSync(path.join(root, 'App.tsx'), 'utf8');
  return [...appSource.matchAll(/path="(\/[^"]*)"/g)].map((match) => match[1]);
};

const catalog = loadCatalog();
const issues = collectIntegrityIssues(catalog, registeredRoutes());

if (issues.length > 0) {
  for (const issue of issues) {
    console.error(`[${issue.code}] ${issue.message}`);
  }
  process.exit(1);
}

const q4 = catalog.problems.filter((problem) => problem.editionId === 'q4-2026');
if (q4.length !== 12) {
  console.error(`Q4 2026 must contain 12 problems, found ${q4.length}`);
  process.exit(1);
}

console.log(
  `Catalog ${catalog.manifest.schemaVersion} valid: ${catalog.editions.length} editions, ${catalog.problems.length} problems, ${catalog.scores.length} published scores, ${catalog.transcripts.length} transcripts`
);
