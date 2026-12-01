export const fr = {
  site: {
    name: 'Jean-Cliford CHARLEMAGNE',
    tagline: 'CTO hands-on / Head of Engineering',
    // Affiché dans l'en-tête, façon chemin de terminal.
    brand: 'jccharlemagne',
  },
  nav: {
    label: 'Navigation principale',
    home: 'Accueil',
    projects: 'Études de cas',
    notes: 'Notes',
    howIWork: 'Ma façon de travailler',
    about: 'À propos',
  },
  home: {
    facts: [
      { label: 'Cible', value: 'SaaS / PaaS B2B' },
      {
        label: 'Stack',
        value: 'Symfony, DDD, CQRS, architecture hexagonale',
      },
      { label: 'Ouvert à', value: 'Head of Engineering, CTO, Staff / Lead' },
    ],
    projectsTitle: 'Études de cas',
    projectsHint: 'Format ADR : contexte, options, décision, bilan',
    projectsEmpty: 'Première étude de cas en cours de rédaction.',
    readProject: "Lire l'étude de cas",
  },
  project: {
    published: 'Publié',
    read: 'Lire',
  },
  facts: {
    role: 'Rôle',
    period: 'Période',
    team: 'Équipe',
    stack: 'Stack',
  },
} as const;
