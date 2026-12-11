import { getPosts, seriesOf, postUrl, formatDate } from '../lib/posts';

// A small index for /search/: title, series, topics and the start of each post.
export async function GET() {
  const posts = await getPosts();
  const index = posts.map((p) => ({
    title: p.data.title,
    url: postUrl(p),
    date: formatDate(p.data.date),
    series: seriesOf(p).name,
    color: seriesOf(p).color,
    topics: p.data.categories.concat(p.data.tags).join(' '),
    text: (p.body ?? '')
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/<\/?[a-z][^>]*>/gi, ' ')
      .replace(/[#>*_`\[\]()!|-]/g, ' ')
      .replace(/\s+/g, ' ')
      .slice(0, 3000),
  }));
  return new Response(JSON.stringify(index), { headers: { 'Content-Type': 'application/json' } });
}
