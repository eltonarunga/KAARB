import { getProblemsForEdition } from './catalog/load';

export interface KAARBQ4Question {
  number: number;
  title: string;
  context: string;
  task: string;
  constraint: string;
}

export const KAARB_Q4_2026_QUESTIONS: KAARBQ4Question[] = getProblemsForEdition('q4-2026').map((problem) => {
  if (problem.format !== 'structured' || !problem.context || !problem.task || !problem.constraint) {
    throw new Error(`Q4 problem ${problem.id} is missing structured fields`);
  }
  return {
    number: problem.number,
    title: problem.title,
    context: problem.context,
    task: problem.task,
    constraint: problem.constraint
  };
});
