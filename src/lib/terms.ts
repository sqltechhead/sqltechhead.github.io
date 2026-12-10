import { getPosts, slugify, type Post } from './posts';

type Field = 'categories' | 'tags';

export async function getTerms(field: Field) {
  const posts = await getPosts();
  const map = new Map<string, { name: string; slug: string; posts: Post[] }>();
  for (const p of posts) {
    for (const name of p.data[field]) {
      const slug = slugify(name);
      if (!map.has(slug)) map.set(slug, { name, slug, posts: [] });
      map.get(slug)!.posts.push(p);
    }
  }
  return [...map.values()].sort((a, b) => b.posts.length - a.posts.length || a.name.localeCompare(b.name));
}
