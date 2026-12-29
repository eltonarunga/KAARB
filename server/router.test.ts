import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { loadServerConfig } from './config';
import { handleApiRequest } from './router';
import { createIsolatedMemoryStore } from './storage';

const config = loadServerConfig({
  KAARB_STORAGE: 'memory',
  KAARB_PREGRADE_ENABLED: 'false',
  KAARB_SUBMISSION_RATE_LIMIT: '2',
  KAARB_SUBMISSION_RATE_WINDOW_MS: '600000'
});

const request = (overrides: Partial<Parameters<typeof handleApiRequest>[0]>) =>
  handleApiRequest(
    {
      method: 'GET',
      path: '/api/health',
      query: {},
      headers: {},
      body: null,
      ip: '203.0.113.10',
      ...overrides
    },
    { config, store: createIsolatedMemoryStore() }
  );

describe('K-AARB API', () => {
  it('returns published Q4 problems', async () => {
    const response = await request({ path: '/api/v1/editions/q4-2026' });
    assert.equal(response.status, 200);
    const body = response.body as { problems: unknown[]; edition: { problemCount: number } };
    assert.equal(body.edition.problemCount, 12);
    assert.equal(body.problems.length, 12);
  });

  it('accepts a submission dry run without publishing', async () => {
    const store = createIsolatedMemoryStore();
    const response = await handleApiRequest(
      {
        method: 'POST',
        path: '/api/v1/submissions',
        query: {},
        headers: {},
        ip: '203.0.113.11',
        body: {
          editionId: 'q4-2026',
          modelName: 'Dry Run Model',
          contactEmail: 'research@example.com',
          dryRun: true,
          answers: [{ problemNumber: 1, text: 'A dry-run answer that will not be stored.' }]
        }
      },
      { config, store }
    );
    assert.equal(response.status, 200);
    assert.deepEqual(response.body, {
      dryRun: true,
      accepted: true,
      status: 'pending',
      published: false,
      editionId: 'q4-2026',
      modelName: 'Dry Run Model'
    });
    assert.equal(await store.countRecentByClient('unused', new Date(0).toISOString()), 0);
  });

  it('stores a real submission as pending only', async () => {
    const store = createIsolatedMemoryStore();
    const response = await handleApiRequest(
      {
        method: 'POST',
        path: '/api/v1/submissions',
        query: {},
        headers: {},
        ip: '203.0.113.12',
        body: {
          editionId: 'q4-2026',
          modelName: 'Pending Model',
          contactEmail: 'intake@example.com',
          answers: [{ problemNumber: 1, text: 'Stored pending answer.' }]
        }
      },
      { config, store }
    );
    assert.equal(response.status, 202);
    const body = response.body as { submission: { id: string; status: string; published: boolean } };
    assert.equal(body.submission.status, 'pending');
    assert.equal(body.submission.published, false);
    const stored = await store.getById(body.submission.id);
    assert.equal(stored?.status, 'pending');
  });

  it('rate limits repeated submissions from the same client', async () => {
    const store = createIsolatedMemoryStore();
    const payload = {
      method: 'POST' as const,
      path: '/api/v1/submissions',
      query: {},
      headers: {},
      ip: '203.0.113.13',
      body: {
        editionId: 'q4-2026',
        modelName: 'Rate Limit Model',
        contactEmail: 'limit@example.com',
        answers: [{ problemNumber: 1, text: 'Repeated submission.' }]
      }
    };
    assert.equal((await handleApiRequest(payload, { config, store })).status, 202);
    assert.equal((await handleApiRequest(payload, { config, store })).status, 202);
    assert.equal((await handleApiRequest(payload, { config, store })).status, 429);
  });

  it('keeps assisted pre-grading disabled by default', async () => {
    const response = await request({
      method: 'POST',
      path: '/api/v1/pregrade',
      body: { editionId: 'q4-2026', problemNumber: 1, answerText: 'Notes only.' }
    });
    assert.equal(response.status, 404);
  });
});
