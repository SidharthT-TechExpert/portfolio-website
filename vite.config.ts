import 'dotenv/config';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function localContactApiPlugin(): Plugin {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res, next) => {
        if (!req.url || (req.url !== '/' && !req.url.startsWith('/?'))) {
          return next();
        }

        const chunks: Buffer[] = [];
        req.on('data', (chunk: Buffer) => chunks.push(chunk));
        req.on('end', async () => {
          try {
            const rawBody = Buffer.concat(chunks).toString('utf8');
            let parsedBody: Record<string, unknown> = {};
            if (rawBody) {
              try {
                parsedBody = JSON.parse(rawBody);
              } catch {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ success: false, message: 'Invalid JSON payload.' }));
                return;
              }
            }

            const apiReq = Object.assign(req, { body: parsedBody });
            const apiRes = {
              status(code: number) {
                res.statusCode = code;
                return apiRes;
              },
              setHeader(name: string, value: string) {
                res.setHeader(name, value);
                return apiRes;
              },
              json(payload: unknown) {
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(payload));
                return apiRes;
              },
            };

            const { default: contactHandler } = await import('./api/contact.js');
            await contactHandler(apiReq, apiRes);
          } catch (err) {
            console.error('[Vite API Middleware Error]', err);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, message: 'Internal server error.' }));
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localContactApiPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          three: ['three'],
          anime: ['animejs'],
        },
      },
    },
  },
  server: {
    port: 5173,
  },
});
