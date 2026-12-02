const monthYear = new Intl.DateTimeFormat('fr-FR', {
  month: 'short',
  year: 'numeric',
  // Les dates du frontmatter (« 2024-03 ») sont lues en UTC : on les affiche en UTC
  // pour ne jamais glisser au mois précédent selon le fuseau de la machine de build.
  timeZone: 'UTC',
});

/** « nov. 2023 » */
export function formatMonthYear(date: Date): string {
  return monthYear.format(date);
}

/** « nov. 2023 – juin 2026 », ou « nov. 2023 – aujourd'hui » si `end` est absent. */
export function formatRange(
  start: Date,
  end: Date | undefined,
  present: string,
): string {
  return `${formatMonthYear(start)} – ${end ? formatMonthYear(end) : present}`;
}
