import { getCollection, type CollectionEntry } from 'astro:content';
import { GUMROAD } from '../config';

export type Post = CollectionEntry<'articulos'>;

export async function getPosts() {
  const posts = await getCollection('articulos', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function slugify(s: string) {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const postUrl = (p: Post) => `/articulos/${p.id}/`;
export const categoryUrl = (c: string) => `/categoria/${slugify(c)}/`;

export function formatDate(d: Date) {
  return d.toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export function gumroadFor(p: Post) {
  const url = p.data.gumroadUrl || GUMROAD.defaultUrl;
  if (!url) return null;
  return {
    url,
    title: p.data.gumroadTitle || GUMROAD.defaultTitle,
    subtitle: p.data.gumroadSubtitle || GUMROAD.defaultSubtitle,
    ctaText: p.data.gumroadCtaText || GUMROAD.defaultCtaText,
    price: p.data.gumroadPrice || GUMROAD.defaultPrice,
  };
}
