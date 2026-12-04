/* global process */
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

/* Local preview only: run the careers form sender (api/apply.js, a Vercel function in production) inside
   the dev server, so "Apply for a Position" can be tested on localhost. It reads GMAIL_USER and
   GMAIL_APP_PASSWORD from .env.local (never committed). */
function localApi(mode) {
  return {
    name: 'take-local-api',
    configureServer(server) {
      const env = loadEnv(mode, process.cwd(), '');
      // the same handlers Vercel runs: /api/apply (careers form) and /api/contact (Let's Talk form)
      for (const name of ['apply', 'contact']) {
        server.middlewares.use(`/api/${name}`, async (req, res) => {
          for (const k of ['RESEND_API_KEY', 'APPLY_FROM', 'GMAIL_USER', 'GMAIL_APP_PASSWORD', 'APPLY_TO', 'CONTACT_TO', 'CONTACT_FROM']) if (env[k]) process.env[k] = env[k];
          res.status = (code) => { res.statusCode = code; return res; };
          res.json = (body) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(body)); };
          try {
            const { default: handler } = await server.ssrLoadModule(`/api/${name}.js`);
            await handler(req, res);
          } catch (e) {
            res.status(500).json({ ok: false, error: `Local form sender failed: ${e.message}` });
          }
        });
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), localApi(mode)],
  server: {
    host: '0.0.0.0',
    port: 5173,
    middlewareMode: false,
    historyApiFallback: true,
  },
}))
