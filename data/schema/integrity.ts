import type { Catalog } from './catalog';

export interface IntegrityIssue {
  code: string;
  message: string;
}

const unique = (values: string[], label: string, issues: IntegrityIssue[]) => {
  const seen = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) {
      issues.push({ code: 'duplicate-id', message: `Duplicate ${label}: ${value}` });
    }
    seen.add(value);
  }
};

export const collectIntegrityIssues = (catalog: Catalog, registeredRoutes: string[] = []): IntegrityIssue[] => {
  const issues: IntegrityIssue[] = [];
  const { manifest, editions, problems, rubrics, models, runs, scores, transcripts } = catalog;

  unique(editions.map((item) => item.id), 'edition id', issues);
  unique(problems.map((item) => item.id), 'problem id', issues);
  unique(rubrics.map((item) => item.id), 'rubric id', issues);
  unique(models.map((item) => item.id), 'model id', issues);
  unique(runs.map((item) => item.id), 'run id', issues);
  unique(scores.map((item) => item.id), 'score id', issues);
  unique(transcripts.map((item) => item.id), 'transcript id', issues);
  unique(transcripts.map((item) => item.route), 'transcript route', issues);
  unique(
    transcripts.flatMap((item) => item.aliases),
    'transcript alias',
    issues
  );

  const editionById = new Map(editions.map((item) => [item.id, item]));
  const rubricById = new Map(rubrics.map((item) => [item.id, item]));
  const modelById = new Map(models.map((item) => [item.id, item]));
  const runById = new Map(runs.map((item) => [item.id, item]));
  const transcriptById = new Map(transcripts.map((item) => [item.id, item]));
  const problemsByEdition = new Map<string, typeof problems>();

  for (const problem of problems) {
    const list = problemsByEdition.get(problem.editionId) ?? [];
    list.push(problem);
    problemsByEdition.set(problem.editionId, list);
    if (!editionById.has(problem.editionId)) {
      issues.push({
        code: 'missing-edition',
        message: `Problem ${problem.id} references unknown edition ${problem.editionId}`
      });
    }
  }

  if (!editionById.has(manifest.currentEditionId)) {
    issues.push({
      code: 'missing-current-edition',
      message: `Manifest currentEditionId ${manifest.currentEditionId} is not in editions`
    });
  }

  for (const editionId of manifest.publishedEditionIds) {
    const edition = editionById.get(editionId);
    if (!edition) {
      issues.push({
        code: 'missing-published-edition',
        message: `Manifest published edition ${editionId} is not in editions`
      });
    } else if (edition.status !== 'published') {
      issues.push({
        code: 'unpublished-manifest-edition',
        message: `Manifest lists ${editionId} as published, but its status is ${edition.status}`
      });
    }
  }

  for (const edition of editions) {
    const editionProblems = (problemsByEdition.get(edition.id) ?? []).slice().sort((a, b) => a.number - b.number);
    if (editionProblems.length !== edition.problemCount) {
      issues.push({
        code: 'problem-count',
        message: `Edition ${edition.id} declares ${edition.problemCount} problems but catalog has ${editionProblems.length}`
      });
    }
    editionProblems.forEach((problem, index) => {
      if (problem.number !== index + 1) {
        issues.push({
          code: 'problem-numbering',
          message: `Edition ${edition.id} problem numbers must be contiguous starting at 1`
        });
      }
    });
    const rubric = rubricById.get(edition.rubricId);
    if (!rubric) {
      issues.push({
        code: 'missing-rubric',
        message: `Edition ${edition.id} references unknown rubric ${edition.rubricId}`
      });
    }
  }

  for (const rubric of rubrics) {
    const weightTotal = rubric.dimensions.reduce((sum, dimension) => sum + dimension.weight, 0);
    if (weightTotal !== rubric.maxScore) {
      issues.push({
        code: 'rubric-weights',
        message: `Rubric ${rubric.id} dimension weights sum to ${weightTotal}, expected ${rubric.maxScore}`
      });
    }
    unique(
      rubric.dimensions.map((dimension) => dimension.id),
      `dimension id in ${rubric.id}`,
      issues
    );
  }

  for (const run of runs) {
    if (!editionById.has(run.editionId)) {
      issues.push({ code: 'missing-edition', message: `Run ${run.id} references unknown edition ${run.editionId}` });
    }
    if (!modelById.has(run.modelId)) {
      issues.push({ code: 'missing-model', message: `Run ${run.id} references unknown model ${run.modelId}` });
    }
    if (run.transcriptId && !transcriptById.has(run.transcriptId)) {
      issues.push({
        code: 'missing-transcript',
        message: `Run ${run.id} references unknown transcript ${run.transcriptId}`
      });
    }
    if (run.status === 'published' && !run.transcriptId) {
      issues.push({
        code: 'published-run-missing-transcript',
        message: `Published run ${run.id} must reference a transcript`
      });
    }
  }

  const scoresByRun = new Map<string, number>();
  for (const score of scores) {
    const run = runById.get(score.runId);
    if (!run) {
      issues.push({ code: 'missing-run', message: `Score ${score.id} references unknown run ${score.runId}` });
      continue;
    }
    if (run.editionId !== score.editionId || run.modelId !== score.modelId) {
      issues.push({
        code: 'score-run-mismatch',
        message: `Score ${score.id} edition/model does not match run ${run.id}`
      });
    }
    if (score.gradingMethod !== 'human-blind' && score.gradingMethod !== 'human-review') {
      issues.push({
        code: 'invalid-grading-method',
        message: `Score ${score.id} must be human graded`
      });
    }
    const edition = editionById.get(score.editionId);
    if (edition) {
      for (const snippet of score.snippets) {
        if (snippet.problemNumber > edition.problemCount) {
          issues.push({
            code: 'snippet-problem-range',
            message: `Score ${score.id} snippet refers to problem ${snippet.problemNumber}, outside edition ${edition.id}`
          });
        }
      }
    }
    scoresByRun.set(score.runId, (scoresByRun.get(score.runId) ?? 0) + 1);
  }

  for (const run of runs) {
    if ((run.status === 'published' || run.status === 'graded') && !scoresByRun.get(run.id)) {
      issues.push({
        code: 'missing-score',
        message: `Run ${run.id} is ${run.status} but has no score`
      });
    }
  }

  const routeSet = new Set(registeredRoutes);
  for (const transcript of transcripts) {
    const run = runById.get(transcript.runId);
    if (!run) {
      issues.push({
        code: 'missing-run',
        message: `Transcript ${transcript.id} references unknown run ${transcript.runId}`
      });
    } else if (run.transcriptId !== transcript.id) {
      issues.push({
        code: 'transcript-run-mismatch',
        message: `Transcript ${transcript.id} is not the transcript registered on run ${run.id}`
      });
    }
    if (registeredRoutes.length > 0) {
      if (!routeSet.has(transcript.route)) {
        issues.push({
          code: 'unregistered-route',
          message: `Transcript route ${transcript.route} is not registered in App.tsx`
        });
      }
      for (const alias of transcript.aliases) {
        if (!routeSet.has(alias)) {
          issues.push({
            code: 'unregistered-alias',
            message: `Transcript alias ${alias} is not registered in App.tsx`
          });
        }
      }
    }
  }

  return issues;
};

export const assertCatalogIntegrity = (catalog: Catalog, registeredRoutes: string[] = []): void => {
  const issues = collectIntegrityIssues(catalog, registeredRoutes);
  if (issues.length > 0) {
    const details = issues.map((issue) => `- [${issue.code}] ${issue.message}`).join('\n');
    throw new Error(`K-AARB catalog integrity check failed:\n${details}`);
  }
};
