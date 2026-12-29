import type { ServerConfig } from '../config';
import { MemorySubmissionStore, memorySubmissionStore } from './memory';
import { PostgresSubmissionStore } from './postgres';
import type { SubmissionStore } from './types';

export const createSubmissionStore = (config: ServerConfig): SubmissionStore => {
  if (config.storage === 'postgres') {
    if (!config.databaseUrl) {
      throw new Error('KAARB_STORAGE=postgres requires DATABASE_URL or KAARB_DATABASE_URL');
    }
    return new PostgresSubmissionStore(config.databaseUrl);
  }
  return memorySubmissionStore;
};

export const createIsolatedMemoryStore = (): SubmissionStore => new MemorySubmissionStore();
