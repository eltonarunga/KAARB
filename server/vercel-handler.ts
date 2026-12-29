import type { IncomingMessage, ServerResponse } from 'node:http';
import { handleApiRequest } from './router';
import { readClientIp } from './http';
import { loadServerConfig } from './config';

export const config = {
  api: {
    bodyParser: false
  }
};

const readBody = async (req: IncomingMessage, maxBytes: number): Promise<unknown> => {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.length;
    if (size > maxBytes) {
      throw Object.assign(new Error('Request body too large'), { status: 413 });
    }
    chunks.push(buffer);
  }
  if (chunks.length === 0) return null;
  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw) return null;
  return JSON.parse(raw);
};

const headerMap = (req: IncomingMessage): Record<string, string | undefined> => {
  const headers: Record<string, string | undefined> = {};
  for (const [key, value] of Object.entries(req.headers)) {
    headers[key.toLowerCase()] = Array.isArray(value) ? value.join(',') : value;
  }
  return headers;
};

const requestPath = (req: IncomingMessage): string => {
  const url = new URL(req.url || '/', 'http://localhost');
  const rewritten = url.searchParams.get('path');
  if (url.pathname === '/api' && rewritten) {
    return `/api/${rewritten.replace(/^\/+/, '')}`;
  }
  return url.pathname;
};

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const serverConfig = loadServerConfig();
  const url = new URL(req.url || '/', 'http://localhost');
  const headers = headerMap(req);

  try {
    const body =
      req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH'
        ? await readBody(req, serverConfig.maxBodyBytes)
        : null;
    const result = await handleApiRequest({
      method: req.method || 'GET',
      path: requestPath(req),
      query: Object.fromEntries(url.searchParams.entries()),
      headers,
      body,
      ip: readClientIp(headers, req.socket?.remoteAddress || 'unknown')
    });
    res.statusCode = result.status;
    for (const [key, value] of Object.entries(result.headers)) {
      res.setHeader(key, value);
    }
    res.end(JSON.stringify(result.body));
  } catch (error) {
    const status = typeof error === 'object' && error && 'status' in error ? Number((error as { status: number }).status) : 400;
    res.statusCode = status;
    res.setHeader('content-type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: error instanceof Error ? error.message : 'Request failed' }));
  }
}
