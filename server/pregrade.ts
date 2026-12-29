import type { ServerConfig } from './config';
import { getProblemsForEdition, getRubric, getEdition } from '../data/catalog/load';

export interface PregradeRequest {
  editionId: string;
  problemNumber: number;
  answerText: string;
}

export interface PregradeResult {
  label: 'assisted-pregrade-not-official';
  disclaimer: string;
  editionId: string;
  problemNumber: number;
  helperModel: string;
  notes: string;
}

const DISCLAIMER =
  'This is an optional assisted pre-grade from Gemini. It is not a blind human grade, it is not an official K-AARB score, and it never publishes results.';

export const runAssistedPregrade = async (
  config: ServerConfig,
  request: PregradeRequest
): Promise<PregradeResult> => {
  if (!config.pregradeEnabled) {
    throw Object.assign(new Error('Assisted pre-grading is disabled'), { status: 404 });
  }
  if (!config.geminiApiKey) {
    throw Object.assign(new Error('Assisted pre-grading is enabled but GEMINI_API_KEY is not set'), { status: 503 });
  }

  const edition = getEdition(request.editionId);
  const problem = getProblemsForEdition(edition.id).find((item) => item.number === request.problemNumber);
  if (!problem) {
    throw Object.assign(new Error(`Unknown problem ${request.problemNumber} for ${edition.id}`), { status: 400 });
  }
  const rubric = getRubric(edition.rubricId);

  const prompt = [
    'You are helping a human K-AARB examiner prepare notes. Do not assign an official score.',
    `Edition: ${edition.title}`,
    `Problem ${problem.number}: ${problem.title}`,
    problem.context ? `Context: ${problem.context}` : '',
    problem.task ? `Task: ${problem.task}` : '',
    problem.constraint ? `Constraint: ${problem.constraint}` : '',
    problem.content ? `Prompt: ${problem.content}` : '',
    `Rubric dimensions: ${rubric.dimensions.map((dimension) => `${dimension.name} (${dimension.weight})`).join('; ')}`,
    `Hard-fail criteria: ${rubric.hardFailCriteria.join(' | ')}`,
    'Candidate answer:',
    request.answerText,
    'Return concise examiner notes covering strengths, gaps, possible hard-fail risks, and questions for the human grader. Do not declare a final mark.'
  ]
    .filter(Boolean)
    .join('\n\n');

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(config.geminiModel)}:generateContent?key=${encodeURIComponent(config.geminiApiKey)}`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }]
      })
    }
  );

  if (!response.ok) {
    throw Object.assign(new Error('Gemini pre-grade request failed'), { status: 502 });
  }

  const payload = (await response.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const notes = payload.candidates?.[0]?.content?.parts?.map((part) => part.text ?? '').join('\n').trim();

  return {
    label: 'assisted-pregrade-not-official',
    disclaimer: DISCLAIMER,
    editionId: edition.id,
    problemNumber: problem.number,
    helperModel: config.geminiModel,
    notes: notes || 'The helper returned no notes.'
  };
};
