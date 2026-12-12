// Node entrypoint for local development and Railway. Serves public/ and /api together.
import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { Hono } from 'hono';
import api from './index.js';

const port = Number(process.env.PORT) || 3000;

const app = new Hono();
app.route('/', api);
app.use('/*', serveStatic({ root: './public' }));

serve({ fetch: app.fetch, port, hostname: '0.0.0.0' }, () => {
  console.log(`Super app: http://localhost:${port}`);
});
