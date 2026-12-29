import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Switch site URL (and public/CNAME) to quassel-irc.org when cutting over to production.
export default defineConfig({
  site: 'https://quassel-irc.net',
  integrations: [sitemap()],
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
  },
});
