import { getCollection, type CollectionEntry } from 'astro:content';

export type NewsPost = CollectionEntry<'news'>;

export function getPostSlug(post: NewsPost): string {
  if (post.data.slug) return post.data.slug;
  // Strip leading YYYY-MM-DD- from filename id
  const base = post.id.replace(/\.md$/, '');
  return base.replace(/^\d{4}-\d{2}-\d{2}-/, '');
}

export function getPostUrl(post: NewsPost): string {
  const year = post.data.date.getUTCFullYear();
  const month = String(post.data.date.getUTCMonth() + 1).padStart(2, '0');
  const slug = getPostSlug(post);
  return `/${year}/${month}/${slug}/`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatDateShort(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getExcerpt(post: NewsPost, maxLength = 240): string {
  if (post.data.excerpt) return post.data.excerpt;
  const raw = post.body ?? '';
  // Respect explicit <!-- break--> or <!--break--> separator if present
  const breakSplit = raw.split(/<!--\s*break\s*-->/i)[0] ?? raw;
  const plain = breakSplit
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`#>~\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (plain.length <= maxLength) return plain;
  const truncated = plain.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  return (lastSpace > 100 ? truncated.slice(0, lastSpace) : truncated).trimEnd() + '…';
}

export async function getSortedPosts(): Promise<NewsPost[]> {
  const posts = await getCollection('news');
  return posts.sort((a, b) => {
    const diff = b.data.date.getTime() - a.data.date.getTime();
    if (diff !== 0) return diff;
    return a.id.localeCompare(b.id);
  });
}

/**
 * Returns the announcement post for a given stable release version (or the latest
 * stable release post overall), strictly excluding posts tagged `prerelease`.
 */
export function findStableReleasePost(posts: NewsPost[], version?: string): NewsPost | undefined {
  const stableReleasePosts = posts.filter(
    (p) => p.data.tags.includes('release') && !p.data.tags.includes('prerelease')
  );
  if (version) {
    const exact = stableReleasePosts.find((p) => p.data.title.includes(version));
    if (exact) return exact;
  }
  return stableReleasePosts[0];
}
