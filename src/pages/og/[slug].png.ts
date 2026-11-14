import type { APIRoute } from 'astro';
import { getPosts } from '../../lib/posts';
import { ogImage } from '../../lib/og';
import { SITE } from '../../config';

export async function getStaticPaths() {
  const posts = await getPosts();
  return [
    ...posts.map((p) => ({ params: { slug: p.id }, props: { title: p.data.title, category: p.data.category } })),
    { params: { slug: 'default' }, props: { title: SITE.tagline, category: SITE.name } },
  ];
}

export const GET: APIRoute = async ({ props }) => {
  const png = await ogImage(props as { title: string; category: string });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
