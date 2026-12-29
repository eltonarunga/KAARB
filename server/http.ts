import { createHash, randomUUID } from 'node:crypto';

export interface ApiRequest {
  method: string;
  path: string;
  query: Record<string, string | undefined>;
  headers: Record<string, string | undefined>;
  body: unknown;
  ip: string;
}

export interface ApiResponse {
  status: number;
  headers: Record<string, string>;
  body: unknown;
}

export const json = (status: number, body: unknown, extraHeaders: Record<string, string> = {}): ApiResponse => ({
  status,
  headers: {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': status === 200 ? 'public, max-age=60' : 'no-store',
    ...extraHeaders
  },
  body
});

export const hashClientKey = (ip: string): string =>
  createHash('sha256').update(`kaarb:${ip || 'unknown'}`).digest('hex');

export const newId = (): string => randomUUID();

export const readClientIp = (headers: Record<string, string | undefined>, fallback = 'unknown'): string => {
  const forwarded = headers['x-forwarded-for'];
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || fallback;
  }
  return headers['x-real-ip'] || fallback;
};
