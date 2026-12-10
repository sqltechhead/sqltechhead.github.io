import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, seriesOf, postUrl } from '../lib/posts';
import { SITE } from '../lib/site';

// Same address as the old Jekyll feed, so existing subscribers keep working.
export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      link: postUrl(p),
      pubDate: p.data.date,
      description: p.data.description ?? `Part of the ${seriesOf(p).name} series.`,
      categories: p.data.categories,
    })),
  });
}
