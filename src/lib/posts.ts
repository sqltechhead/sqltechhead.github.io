import { getCollection, type CollectionEntry } from 'astro:content';
import { SERIES, OTHER, type Series } from './series';

export type Post = CollectionEntry<'posts'>;

export function seriesOf(post: Post): Series {
  return SERIES.find((s) => s.categories.some((c) => post.data.categories.includes(c))) ?? OTHER;
}

/** All posts, newest first. Posts with the same date are ordered by `part` (highest first). */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts');
  return posts.sort(
    (a, b) =>
      b.data.date.valueOf() - a.data.date.valueOf() ||
      (b.data.part ?? 0) - (a.data.part ?? 0) ||
      a.data.title.localeCompare(b.data.title),
  );
}

/** Each series with its posts oldest-first (reading order), newest series first. */
export async function getSeries() {
  const posts = await getPosts();
  const all = [...SERIES, OTHER].map((s) => ({
    ...s,
    posts: posts.filter((p) => seriesOf(p).slug === s.slug).reverse(),
  }));
  return all
    .filter((s) => s.posts.length > 0)
    .sort((a, b) => b.posts.at(-1)!.data.date.valueOf() - a.posts.at(-1)!.data.date.valueOf());
}

export const postUrl = (post: Post) => `/posts/${post.id}/`;

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export function readingTime(body = ''): number {
  return Math.max(1, Math.round(body.split(/\s+/).length / 220));
}

export function slugify(s: string): string {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
