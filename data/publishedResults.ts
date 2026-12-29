import {
  getModelDisplayName,
  getPublishedScoresForEdition,
  getTranscriptForRun
} from './catalog/load';

export interface ModelResult {
  name: string;
  score: number | string;
  note: string;
  showFullLink?: boolean;
  fullLinkPath?: string;
  answers: { q: number; a: string }[];
}

const toModelResult = (editionId: string): ModelResult[] =>
  getPublishedScoresForEdition(editionId).map((score) => {
    const transcript = getTranscriptForRun(score.runId);
    return {
      name: getModelDisplayName(score.modelId),
      score: score.overallPercent,
      note: score.note,
      showFullLink: Boolean(transcript?.published && transcript.route),
      fullLinkPath: transcript?.route,
      answers: score.snippets.map((snippet) => ({
        q: snippet.problemNumber,
        a: snippet.text
      }))
    };
  });

export const modelResultsDataQ1: ModelResult[] = toModelResult('q1-2026');
export const modelResultsDataQ2: ModelResult[] = toModelResult('q2-2026');
export const modelResultsDataQ3: ModelResult[] = toModelResult('q3-2026');
export const modelResultsDataQ4: ModelResult[] = toModelResult('q4-2026');
