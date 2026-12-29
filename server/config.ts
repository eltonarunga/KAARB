export type StorageKind = 'memory' | 'postgres';

export interface ServerConfig {
  storage: StorageKind;
  databaseUrl: string | null;
  rateLimitMax: number;
  rateLimitWindowMs: number;
  maxBodyBytes: number;
  pregradeEnabled: boolean;
  geminiApiKey: string | null;
  geminiModel: string;
}

const parsePositiveInt = (value: string | undefined, fallback: number): number => {
  if (!value) return fallback;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

export const loadServerConfig = (env: NodeJS.ProcessEnv = process.env): ServerConfig => {
  const storage = env.KAARB_STORAGE === 'postgres' ? 'postgres' : 'memory';
  return {
    storage,
    databaseUrl: env.DATABASE_URL?.trim() || env.KAARB_DATABASE_URL?.trim() || null,
    rateLimitMax: parsePositiveInt(env.KAARB_SUBMISSION_RATE_LIMIT, 5),
    rateLimitWindowMs: parsePositiveInt(env.KAARB_SUBMISSION_RATE_WINDOW_MS, 10 * 60 * 1000),
    maxBodyBytes: parsePositiveInt(env.KAARB_MAX_BODY_BYTES, 512 * 1024),
    pregradeEnabled: env.KAARB_PREGRADE_ENABLED === 'true',
    geminiApiKey: env.GEMINI_API_KEY?.trim() || null,
    geminiModel: env.KAARB_PREGRADE_MODEL?.trim() || 'gemini-2.0-flash'
  };
};
