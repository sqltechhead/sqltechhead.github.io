import type { APIRoute, GetStaticPaths } from 'astro';
import { getPosts, getSeries, seriesOf, formatDate } from '../../lib/posts';
import { SITE } from '../../lib/site';
import { ogImage } from '../../lib/og';

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPosts();
  const series = await getSeries();
  const postPaths = posts.map((p) => {
    const s = seriesOf(p);
    const parts = series.find((x) => x.slug === s.slug)?.posts ?? [];
    const i = parts.findIndex((x) => x.id === p.id);
    const kicker = s.slug !== 'more' && parts.length > 1 ? `${s.name} · part ${i + 1} of ${parts.length}` : s.name;
    return { params: { slug: p.id }, props: { title: p.data.title, kicker, color: s.color, footer: `${formatDate(p.data.date)} · sqltechhead.github.io` } };
  });
  return [
    ...postPaths,
    { params: { slug: 'site' }, props: { title: SITE.tagline, kicker: 'Illustrated database internals', color: '#FFC857', footer: 'SQL Server · ClickHouse · Databricks · BigQuery · Cosmos DB' } },
  ];
};

export const GET: APIRoute = async ({ props }) => {
  const png = await ogImage(props as { title: string; kicker: string; color: string; footer: string });
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
