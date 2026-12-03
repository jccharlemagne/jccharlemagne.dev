export const fr = {
  site: {
    name: 'Jean-Cliford CHARLEMAGNE',
    tagline: 'Lead engineer et architecte logiciel, CTO en 2026',
    // Affiché dans l'en-tête, façon chemin de terminal.
    brand: 'jccharlemagne',
  },
  nav: {
    label: 'Navigation principale',
    home: 'Accueil',
    projects: 'Études de cas',
    notes: 'Notes',
    howIWork: 'Ma façon de travailler',
    // Bouton du menu sur mobile, lu par les lecteurs d'écran.
    menu: 'Menu',
    about: 'À propos',
  },
  home: {
    available: 'Ouvert à un poste de Head of Engineering ou de CTO',
    portraitAlt: 'Portrait de Jean-Cliford CHARLEMAGNE',
    // Accroche : la partie `accent` est mise en couleur.
    headline: {
      before: 'Je construis des équipes et des architectures qui vont ',
      accent: 'vite, longtemps',
      after: '.',
    },
    lede: 'Symfony, DDD, CQRS, architecture hexagonale. Je cherche un poste de Head of Engineering ou de CTO hands-on sur un produit SaaS ou PaaS B2B, et reste ouvert aux rôles de Staff ou de Lead.',
    cv: 'Télécharger le CV',
    // Chiffres clés : uniquement des faits du parcours.
    figures: [
      { value: '2006', label: 'Développeur depuis' },
      { value: '7 ans', label: 'Lead Software Engineer' },
      { value: '3', label: 'Plateformes SaaS dirigées comme CTO' },
    ],
    projectsLabel: '// études de cas',
    projectsTitle: 'Études de cas',
    projectsHint: 'Format ADR : contexte, options, décision, bilan',
    projectsEmpty: 'Première étude de cas en cours de rédaction.',
    readProject: "Lire l'étude de cas",
    howIWorkLabel: '// méthode',
    howIWorkMore: 'Lire la page complète',
    careerLabel: '// parcours',
    careerTitle: 'Parcours récent',
    careerMore: 'Tout le parcours',
    contactLabel: '// contact',
    contactTitle: 'Un poste à pourvoir ? Parlons-en.',
  },
  project: {
    published: 'Publié',
    draft: 'Brouillon',
    read: 'Lire',
    updated: 'Mis à jour en',
    backToList: 'Toutes les études de cas',
  },
  about: {
    careerLabel: '// parcours',
    careerTitle: 'Parcours',
    earlierTitle: 'Auparavant',
    relatedProjects: 'Études de cas',
    present: "aujourd'hui",
  },
  howIWork: {
    outline: 'En bref',
  },
  cv: {
    // Nom du lien vers le site, annoncé à la place de l'icône.
    site: 'Portfolio',
    links: 'Liens',
    profile: 'Profil',
    experience: 'Expérience',
    caseStudy: 'Étude de cas',
    skills: 'Compétences',
    education: 'Formation',
    languages: 'Langues',
    pdf: 'Télécharger le PDF',
  },
  // Annoncé aux lecteurs d'écran sur les liens externes, qui s'ouvrent dans un nouvel onglet.
  newTab: 'nouvel onglet',
  // Liens publics. On en ajoute un dès qu'on a l'URL réelle (email, GitHub, CV…).
  // `external` : s'ouvre dans un nouvel onglet (annoncé aux lecteurs d'écran).
  contact: [
    // Email en clair : le libellé est l'adresse elle-même.
    {
      label: 'jeancliford.charlemagne@gmail.com',
      href: 'mailto:jeancliford.charlemagne@gmail.com',
      external: false,
      icon: 'email',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/jean-cliford-charlemagne-0081a013/',
      external: true,
      icon: 'linkedin',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/jccharlemagne',
      external: true,
      icon: 'github',
    },
    {
      label: 'CV',
      href: '/cv-jccharlemagne.pdf',
      external: false,
      icon: 'cv',
      // Précisé aux lecteurs d'écran : le lien ouvre un PDF.
      hint: 'PDF',
    },
  ],
  facts: {
    role: 'Rôle',
    period: 'Période',
    team: 'Équipe',
    stack: 'Stack',
  },
} as const;
