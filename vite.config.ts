import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { handleEnquiryRequest } from './server/enquiryHandler.ts';

function enquiryApiPlugin(): Plugin {
  return {
    name: 'enquiry-api-middleware',
    configureServer(server) {
      server.middlewares.use('/api/enquiry', (req, res, next) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }

        let body = '';
        req.on('data', (chunk) => {
          body += chunk;
          if (body.length > 64 * 1024) {
            res.statusCode = 413;
            res.end(JSON.stringify({ error: 'Payload too large' }));
            req.destroy();
          }
        });

        req.on('end', async () => {
          try {
            const parsed = JSON.parse(body || '{}');
            const ip = req.socket.remoteAddress || 'unknown';
            const result = await handleEnquiryRequest(parsed, ip);
            res.statusCode = result.status;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(result.body));
          } catch {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Invalid JSON request body' }));
          }
        });

        req.on('error', () => next());
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), enquiryApiPlugin()],
});
