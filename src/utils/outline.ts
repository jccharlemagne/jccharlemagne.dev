import type { MarkdownHeading } from 'astro';

/**
 * Sommaire d'une page Markdown : chaque titre de niveau 2 et la phrase en gras qui ouvre sa
 * section. Les phrases sont lues dans le Markdown, pour n'avoir qu'une seule source.
 */
export function getOutline(
  body: string | undefined,
  headings: MarkdownHeading[],
) {
  const takeaways = [...(body ?? '').matchAll(/^## .+\n+\*\*(.+?)\*\*/gm)].map(
    (match) => match[1],
  );
  return headings
    .filter((heading) => heading.depth === 2)
    .map((heading, index) => ({ ...heading, takeaway: takeaways[index] }));
}
