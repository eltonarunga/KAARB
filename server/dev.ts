import { createServer } from 'node:http';
import { loadServerConfig } from './config';
import { readClientIp } from './http';
import { handleApiRequest } from './router';

const port = Number.parseInt(process.env.KAARB_API_PORT || '3001', 10);
const config = loadServerConfig();

const server = createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://127.0.0.1:${port}`);
  const headers: Record<string, string | undefined> = {};
  for (const [key, value] of Object.entries(req.headers)) {
    headers[key.toLowerCase()] = Array.isArray(value) ? value.join(',') : value;
  }

  try {
    const chunks: Buffer[] = [];
    let size = 0;
    for await (const chunk of req) {
      const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      size += buffer.length;
      if (size > config.maxBodyBytes) {
        res.statusCode = 413;
        res.setHeader('content-type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ error: 'Request body too large' }));
        return;
      }
      chunks.push(buffer);
    }
    const raw = Buffer.concat(chunks).toString('utf8');
    const body = raw ? JSON.parse(raw) : null;
    const result = await handleApiRequest({
      method: req.method || 'GET',
      path: url.pathname,
      query: Object.fromEntries(url.searchParams.entries()),
      headers,
      body,
      ip: readClientIp(headers, req.socket.remoteAddress || 'unknown')
    });
    res.statusCode = result.status;
    for (const [key, value] of Object.entries(result.headers)) {
      res.setHeader(key, value);
    }
    res.end(JSON.stringify(result.body));
  } catch (error) {
    res.statusCode = 400;
    res.setHeader('content-type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: error instanceof Error ? error.message : 'Request failed' }));
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`K-AARB API listening on http://127.0.0.1:${port}`);
});
