import type { MarkdownHeading } from 'astro';

/**
 * Sommaire d'une page Markdown : chaque titre de niveau 2 et, s'il y en a une, la phrase en gras
 * qui ouvre sa section. Les phrases sont lues dans le Markdown, pour n'avoir qu'une seule source.
 */
export function getOutline(
  body: string | undefined,
  headings: MarkdownHeading[],
) {
  // Une section par titre de niveau 2, dans l'ordre des `headings` ; ce qui précède le premier
  // titre (imports MDX, chapeau) est écarté.
  const sections = (body ?? '').split(/^## .+$/m).slice(1);
  const takeaways = sections.map((section) =>
    section
      .match(/^\s*\*\*([\s\S]+?)\*\*/)?.[1]
      // Une phrase en gras peut tenir sur plusieurs lignes du Markdown.
      .replace(/\s+/g, ' '),
  );
  return headings
    .filter((heading) => heading.depth === 2)
    .map((heading, index) => ({ ...heading, takeaway: takeaways[index] }));
}
