import { getCollection, type CollectionEntry } from 'astro:content';

/**
 * Études de cas triées par pertinence (`order`, puis `title`).
 * Les brouillons ne sont visibles qu'en développement : ils ne sont jamais publiés.
 */
export async function getProjects(): Promise<CollectionEntry<'projects'>[]> {
  const projects = await getCollection(
    'projects',
    ({ data }) => import.meta.env.DEV || !data.draft,
  );
  return projects.sort(
    (a, b) =>
      a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
}

/** « ADR-001 » pour la première étude de cas de la liste triée. */
export function adrId(index: number): string {
  return `ADR-${String(index + 1).padStart(3, '0')}`;
}
