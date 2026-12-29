export type SubmissionStatus = 'pending';

export interface SubmissionAnswer {
  problemNumber: number;
  text: string;
}

export interface PendingSubmission {
  id: string;
  status: SubmissionStatus;
  createdAt: string;
  editionId: string;
  modelName: string;
  modelVendor: string | null;
  contactEmail: string;
  notes: string | null;
  answers: SubmissionAnswer[];
  clientKeyHash: string;
}

export interface SubmissionStore {
  createPending(submission: PendingSubmission): Promise<PendingSubmission>;
  getById(id: string): Promise<PendingSubmission | null>;
  countRecentByClient(clientKeyHash: string, sinceIso: string): Promise<number>;
}
