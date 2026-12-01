// Contenu de maquette, tiré uniquement de CLAUDE.md. Rien n'est inventé :
// ce qui manque est affiché comme « à rédiger ».
export const mock = {
  name: 'Jean-Cliford CHARLEMAGNE',
  firstName: 'Jean-Cliford',
  lastName: 'CHARLEMAGNE',
  tagline: 'CTO hands-on / Head of Engineering',
  // Accroche provisoire, à réécrire par Jean-Cliford : sert seulement à juger la typo.
  headlineStart: 'Je conçois des architectures',
  headlineEm: 'qui tiennent',
  headlineEnd: ', et les équipes qui les font vivre.',
  pitch:
    'CTO hands-on et Head of Engineering sur des produits SaaS et PaaS B2B.',
  stack: ['Symfony', 'DDD', 'CQRS', 'Architecture hexagonale'],
  nav: [
    { label: 'Études de cas', href: '#' },
    { label: 'Notes', href: '#' },
    { label: 'Ma façon de travailler', href: '#' },
    { label: 'À propos', href: '#' },
  ],
  projects: [
    {
      title: 'Identity Provider',
      subtitle: 'SSO Syment / Door-In',
      role: 'Lead puis CTO',
      period: 'début 2026 → nov. 2026',
      summary: null as string | null,
      ready: true,
    },
    {
      title: 'Centre de notifications',
      subtitle: null as string | null,
      role: null as string | null,
      period: null as string | null,
      summary: null as string | null,
      ready: false,
    },
    {
      title: 'Client mail',
      subtitle: null as string | null,
      role: null as string | null,
      period: null as string | null,
      summary: null as string | null,
      ready: false,
    },
  ],
  todo: 'Résumé à rédiger.',
  soon: 'À venir',
};

export const pistes = [
  { slug: 'a', name: 'A — Éditorial' },
  { slug: 'b', name: "B — Fiche d'ingénieur" },
  { slug: 'b2', name: 'B2 — Ingénieur contrasté' },
  { slug: 'c', name: 'C — Grotesk' },
];
