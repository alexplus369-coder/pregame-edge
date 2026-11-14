import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Limpia comillas tipográficas que Notion agrega al copiar (“texto” → texto)
const clean = (s: string) =>
  s
    .trim()
    .replace(/^[“"'‘]+|[”"'’]+$/g, '')
    .trim();

const text = z.string().transform(clean);
const optionalText = z
  .string()
  .optional()
  .transform((s) => (s ? clean(s) : undefined))
  .transform((s) => (s ? s : undefined));

const articulos = defineCollection({
  // Los archivos que empiezan con "_" (como _plantilla.md) no se publican
  loader: glob({ pattern: ['**/*.md', '!**/_*.md'], base: './src/content/articulos' }),
  schema: z.object({
    title: text,
    description: text,
    pubDate: z.coerce.date().default(() => new Date()),
    updatedDate: z.coerce.date().optional(),
    category: text.default('Fútbol'),
    tags: z
      .union([z.array(z.string()), z.string()])
      .optional()
      .transform((t) =>
        (Array.isArray(t) ? t : (t ?? '').split(','))
          .map((x) => clean(String(x)))
          .filter(Boolean),
      ),
    author: optionalText,
    cover: optionalText, // ej. /images/mi-foto.webp o una URL completa
    coverAlt: optionalText,
    featured: z.coerce.boolean().default(false),
    draft: z.coerce.boolean().default(false),
    // Gumroad (opcionales: si faltan se usa el producto por defecto de src/config.ts)
    gumroadUrl: optionalText,
    gumroadTitle: optionalText,
    gumroadSubtitle: optionalText,
    gumroadCtaText: optionalText,
    gumroadPrice: optionalText,
  }),
});

export const collections = { articulos };
