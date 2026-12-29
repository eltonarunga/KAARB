import { build } from 'esbuild';

await build({
  entryPoints: ['server/vercel-handler.ts'],
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: 'api/index.js',
  packages: 'external',
  banner: {
    js: 'import { createRequire } from "node:module"; const require = createRequire(import.meta.url);'
  }
});
