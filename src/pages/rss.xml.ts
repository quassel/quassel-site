import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../data/site';
import { getExcerpt, getPostUrl, getSortedPosts } from '../utils/news';

export async function GET(context: APIContext) {
  const posts = await getSortedPosts();
  return rss({
    title: `${SITE.title} — News`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: posts.slice(0, 30).map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: getExcerpt(post, 320),
      link: getPostUrl(post),
      categories: post.data.tags,
    })),
    customData: '<language>en-us</language>',
  });
}
