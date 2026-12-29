import type { PendingSubmission, SubmissionStore } from './types';

export class MemorySubmissionStore implements SubmissionStore {
  private readonly records = new Map<string, PendingSubmission>();

  async createPending(submission: PendingSubmission): Promise<PendingSubmission> {
    this.records.set(submission.id, submission);
    return submission;
  }

  async getById(id: string): Promise<PendingSubmission | null> {
    return this.records.get(id) ?? null;
  }

  async countRecentByClient(clientKeyHash: string, sinceIso: string): Promise<number> {
    let count = 0;
    for (const record of this.records.values()) {
      if (record.clientKeyHash === clientKeyHash && record.createdAt >= sinceIso) {
        count += 1;
      }
    }
    return count;
  }
}

export const memorySubmissionStore = new MemorySubmissionStore();
