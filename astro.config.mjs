import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const pagefindDir = fileURLToPath(new URL('./dist/pagefind', import.meta.url));

// Serve the built Pagefind search index from dist/pagefind during `astro dev`
function servePagefindInDev() {
  return {
    name: 'serve-pagefind-in-dev',
    configureServer(server) {
      server.middlewares.use('/pagefind', (req, res, next) => {
        const cleanUrl = (req.url || '/').split('?')[0].replace(/^\/+/, '');
        const filePath = path.join(pagefindDir, cleanUrl);
        if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
          const ext = path.extname(filePath);
          const mime =
            ext === '.js'
              ? 'application/javascript'
              : ext === '.css'
                ? 'text/css'
                : ext === '.wasm'
                  ? 'application/wasm'
                  : ext === '.json'
                    ? 'application/json'
                    : 'application/octet-stream';
          res.setHeader('Content-Type', mime);
          fs.createReadStream(filePath).pipe(res);
          return;
        }
        next();
      });
    },
  };
}

// Switch site URL (and public/CNAME) to quassel-irc.org when cutting over to production.
export default defineConfig({
  site: 'https://quassel-irc.net',
  integrations: [sitemap()],
  vite: {
    plugins: [servePagefindInDev()],
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
  redirects: {
    '/node/6': '/features/',
    '/node/121': '/get-involved/',
    '/node/136': '/2021/06/moving-our-home-good-riddance-freenode-hello-libera-chat/',
    '/node/137': '/2022/01/happy-new-year-with-quassel-0-14-0/',
    '/image/tid/1': '/screenshots/',
    '/blog': '/news/',
    '/blog/feed': '/rss.xml',
    '/blog/atom/feed': '/rss.xml',
    '/contact': '/get-involved/',
    '/year-archive': '/archive/',
    '/nightly': '/downloads/#snapshots',
    '/pub': 'https://pub.quassel-irc.org/',
  },
});
