import { ZodError } from 'zod';
import {
  getEdition,
  getProblemsForEdition,
  getPublishedScoresForEdition,
  getRubric,
  loadCatalog
} from '../data/catalog/load';
import { loadServerConfig, type ServerConfig } from './config';
import { hashClientKey, json, newId, type ApiRequest, type ApiResponse } from './http';
import { runAssistedPregrade } from './pregrade';
import { createSubmissionStore } from './storage';
import type { SubmissionStore } from './storage/types';
import { assertSubmissionFitsEdition, parseSubmissionRequest } from './validation';

export interface RouterDeps {
  config?: ServerConfig;
  store?: SubmissionStore;
}

const publicSubmission = (record: {
  id: string;
  status: string;
  createdAt: string;
  editionId: string;
  modelName: string;
}) => ({
  id: record.id,
  status: record.status,
  createdAt: record.createdAt,
  editionId: record.editionId,
  modelName: record.modelName,
  published: false
});

export const handleApiRequest = async (request: ApiRequest, deps: RouterDeps = {}): Promise<ApiResponse> => {
  const config = deps.config ?? loadServerConfig();
  const store = deps.store ?? createSubmissionStore(config);
  const path = request.path.replace(/\/+$/, '') || '/';

  try {
    if (request.method === 'GET' && (path === '/api/health' || path === '/health')) {
      return json(200, {
        ok: true,
        service: 'kaarb-api',
        storage: config.storage,
        pregradeEnabled: config.pregradeEnabled
      });
    }

    if (request.method === 'GET' && path === '/api/v1/catalog') {
      const catalog = loadCatalog();
      return json(200, {
        manifest: catalog.manifest,
        editions: catalog.editions,
        rubrics: catalog.rubrics
      });
    }

    if (request.method === 'GET' && path === '/api/v1/editions') {
      return json(200, { editions: loadCatalog().editions });
    }

    const editionMatch = path.match(/^\/api\/v1\/editions\/([a-z0-9-]+)$/);
    if (request.method === 'GET' && editionMatch) {
      const edition = getEdition(editionMatch[1]);
      return json(200, {
        edition,
        problems: getProblemsForEdition(edition.id),
        rubric: getRubric(edition.rubricId)
      });
    }

    const resultsMatch = path.match(/^\/api\/v1\/editions\/([a-z0-9-]+)\/results$/);
    if (request.method === 'GET' && resultsMatch) {
      const edition = getEdition(resultsMatch[1]);
      const catalog = loadCatalog();
      const scores = getPublishedScoresForEdition(edition.id).map((score) => {
        const model = catalog.models.find((item) => item.id === score.modelId);
        const transcript = catalog.transcripts.find((item) => item.runId === score.runId);
        return {
          ...score,
          modelName: model?.displayName ?? score.modelId,
          transcriptRoute: transcript?.route ?? null
        };
      });
      return json(200, { editionId: edition.id, results: scores });
    }

    const transcriptMatch = path.match(/^\/api\/v1\/transcripts\/([a-z0-9-]+)$/);
    if (request.method === 'GET' && transcriptMatch) {
      const transcript = loadCatalog().transcripts.find((item) => item.id === transcriptMatch[1]);
      if (!transcript || !transcript.published) {
        return json(404, { error: 'Transcript not found' });
      }
      return json(200, { transcript });
    }

    if (request.method === 'POST' && path === '/api/v1/submissions') {
      const parsed = parseSubmissionRequest(request.body);
      if (parsed.website) {
        return json(400, { error: 'Submission rejected' });
      }
      assertSubmissionFitsEdition(parsed);

      const clientKeyHash = hashClientKey(request.ip);
      const sinceIso = new Date(Date.now() - config.rateLimitWindowMs).toISOString();
      const recent = await store.countRecentByClient(clientKeyHash, sinceIso);
      if (recent >= config.rateLimitMax) {
        return json(429, { error: 'Submission rate limit exceeded' }, { 'retry-after': String(Math.ceil(config.rateLimitWindowMs / 1000)) });
      }

      if (parsed.dryRun) {
        return json(200, {
          dryRun: true,
          accepted: true,
          status: 'pending',
          published: false,
          editionId: parsed.editionId,
          modelName: parsed.modelName
        });
      }

      const created = await store.createPending({
        id: newId(),
        status: 'pending',
        createdAt: new Date().toISOString(),
        editionId: parsed.editionId,
        modelName: parsed.modelName,
        modelVendor: parsed.modelVendor ?? null,
        contactEmail: parsed.contactEmail,
        notes: parsed.notes ?? null,
        answers: parsed.answers,
        clientKeyHash
      });

      return json(202, {
        submission: publicSubmission(created),
        message: 'Submission stored as pending. It is not published and is not an official score.'
      });
    }

    if (request.method === 'GET' && path.startsWith('/api/v1/submissions/')) {
      return json(404, { error: 'Pending submissions are not publicly readable' });
    }

    if (request.method === 'POST' && path === '/api/v1/pregrade') {
      if (!config.pregradeEnabled) {
        return json(404, { error: 'Assisted pre-grading is disabled' });
      }
      const body = request.body as { editionId?: string; problemNumber?: number; answerText?: string };
      if (!body?.editionId || !body.problemNumber || !body.answerText) {
        return json(400, { error: 'editionId, problemNumber and answerText are required' });
      }
      const result = await runAssistedPregrade(config, {
        editionId: body.editionId,
        problemNumber: body.problemNumber,
        answerText: body.answerText
      });
      return json(200, result);
    }

    return json(404, { error: 'Not found' });
  } catch (error) {
    if (error instanceof ZodError) {
      return json(400, { error: 'Invalid request', details: error.issues });
    }
    const status = typeof error === 'object' && error && 'status' in error ? Number((error as { status: number }).status) : 400;
    const message = error instanceof Error ? error.message : 'Request failed';
    if (status >= 500) {
      return json(status, { error: message });
    }
    return json(400, { error: message });
  }
};
