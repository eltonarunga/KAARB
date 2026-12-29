import { getEdition, getProblemsForEdition, getRubric } from './catalog/load';

export interface KAARBQuestion {
  number: number;
  title: string;
  context: string;
  task: string;
  constraint: string;
  formulaHighlight?: string;
}

export interface PreviousExamQuestion {
  number: number;
  title: string;
  content: string;
}

export interface ScoringDimension {
  dimension: string;
  weight: number;
}

const q3Problems = getProblemsForEdition('q3-2026');
const previousProblems = getProblemsForEdition('q1-2026');
const weightedRubric = getRubric(getEdition('q3-2026').rubricId);

export const KAARB_Q3_2026_QUESTIONS: KAARBQuestion[] = q3Problems.map((problem) => {
  if (problem.format !== 'structured' || !problem.context || !problem.task || !problem.constraint) {
    throw new Error(`Q3 problem ${problem.id} is missing structured fields`);
  }
  return {
    number: problem.number,
    title: problem.title,
    context: problem.context,
    task: problem.task,
    constraint: problem.constraint,
    formulaHighlight: problem.formulaHighlight
  };
});

export const KAARB_SCORING_FRAMEWORK: ScoringDimension[] = weightedRubric.dimensions.map((dimension) => ({
  dimension: dimension.name,
  weight: dimension.weight
}));

export const KAARB_HARD_FAIL_CRITERIA: string[] = weightedRubric.hardFailCriteria;

export const PREVIOUS_EXAM_QUESTIONS: PreviousExamQuestion[] = previousProblems.map((problem) => {
  if (problem.format !== 'prompt' || !problem.content) {
    throw new Error(`Previous exam problem ${problem.id} is missing prompt content`);
  }
  return {
    number: problem.number,
    title: problem.title,
    content: problem.content
  };
});
