import type { APIRoute } from 'astro';
import { getPosts, postUrl } from '../lib/posts';
import { plainExcerpt } from '../lib/markdown';

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const items = posts.map((p) => ({
    u: postUrl(p),
    t: p.data.title,
    d: p.data.description,
    c: p.data.category,
    g: p.data.tags.join(' '),
    x: plainExcerpt(p.body ?? '', 600),
  }));
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
