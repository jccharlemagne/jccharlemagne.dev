# jccharlemagne.dev — Portfolio de Jean-Cliford CHARLEMAGNE

Portfolio technique et site personnel de Jean-Cliford CHARLEMAGNE, lead engineer et architecte logiciel, CTO en 2026
(Symfony, DDD, CQRS, architecture hexagonale). Le site doit rester simple à maintenir :
ajouter une étude de cas ou une note = ajouter un fichier Markdown.

## Cible et positionnement

- Postes visés : Head of Engineering / CTO hands-on sur un produit SaaS ou PaaS B2B ; ouvert aux postes Staff / Lead.
- Présentation : **lead engineer et architecte logiciel, CTO en 2026**. Le parcours se raconte dans l'ordre
  (développeur depuis 2006, Lead Software Engineer depuis 2019, CTO en 2026) : ne jamais formuler les choses
  comme si Jean-Cliford était CTO depuis longtemps (le titre de CTO date de juillet 2026). Les postes visés
  restent une ambition assumée, appuyée sur 7 ans et demi de Lead.
- Lecteurs : recruteurs tech, CTO, fondateurs. Ils doivent comprendre comment Jean-Cliford raisonne, pas seulement ce qu'il a livré.
- Le site est lui-même une démonstration technique : code propre, build rapide, pas de sur-ingénierie.
  Le dépôt est **public** : le code et l'historique de commits font partie de la démonstration.

## Choix techniques

- **Astro**, génération statique, aucun JavaScript côté client sauf besoin explicite.
  Version figée dans `package.json` (Astro **7.4.13** à l'initialisation, décembre 2026).
- Contenus en **content collections** déclarées dans `src/content.config.ts` (loader `glob`, schémas `astro/zod`).
- **CSS natif** : variables CSS + styles scopés d'Astro. Pas de Tailwind ni de framework CSS.
- Hébergement **Vercel** (plan Hobby, usage personnel), déploiement automatique sur push de `main`, previews par branche.
- Domaine : **jccharlemagne.dev**. La redirection `www` → domaine principal se règle dans le tableau de bord Vercel,
  pas dans le code (pas de `vercel.json` pour ça).

## Outillage

- **Node 24** (LTS) : `.nvmrc` et `engines` du `package.json` (`24.x`, lu aussi par Vercel). Astro 7 exige Node ≥ 22.23.
- **pnpm**, version figée dans le champ `packageManager` (activé via corepack).
- **TypeScript 6** : `@astrojs/check` ne prend pas encore en charge TypeScript 7.
- **Prettier** + `prettier-plugin-astro`.
- **`astro check`** exécuté dans le build (`astro check && astro build`).
- Pas d'ESLint en v1 (trop peu de TypeScript pour qu'il soit utile).
- **commitlint** (Conventional Commits) via un hook **husky** `commit-msg`.

## Commandes

```bash
nvm use               # Node 24 (.nvmrc)
pnpm install
pnpm dev              # serveur de dev
pnpm build            # astro check + build statique dans dist/
pnpm preview          # sert dist/
pnpm format           # Prettier (pnpm format:check pour vérifier sans écrire)
pnpm og-image         # Régénère og-default.png et apple-touch-icon.png
pnpm cv               # Régénère public/cv-jccharlemagne.pdf depuis la page /cv/
```

Les avertissements `No files found` du loader `glob` sont normaux tant qu'une collection est vide.

## Workflow Git

- `main` protégée : tout passe par une branche et une PR, même en solo.
- Chaque PR a sa preview Vercel, relue avant fusion.

## Langue et i18n

- Contenu en **français**.
- URL en **anglais** : `/projects/`, `/notes/`, `/about`, `/how-i-work`.
- i18n natif d'Astro configuré dès le départ : `defaultLocale: 'fr'`, `prefixDefaultLocale: false`.
  Une future version anglaise vivra sous `/en/…` ; les URL françaises ne changeront jamais.
- Pas de texte en dur dans les composants :
  - libellés d'interface (navigation, intitulés de fiche…) dans `src/i18n/fr.ts`, un simple objet, sans bibliothèque ;
  - texte des pages `about` et `how-i-work` en Markdown dans la collection `pages`, le `.astro` ne fait que la mise en page.

## Structure

```
src/
├── content/
│   ├── experiences/      # Une expérience pro par fichier (entreprise, rôle, dates)
│   ├── projects/         # Études de cas
│   ├── notes/            # Formats courts : choix techniques, retours d'expérience
│   └── pages/            # Texte des pages about et how-i-work
├── assets/
│   └── diagrams/         # Schémas SVG, inclus en ligne
├── i18n/
│   └── fr.ts             # Libellés d'interface
├── styles/
│   └── global.css        # Variables CSS (couleurs, typo, espacements) et styles de base
├── utils/
│   ├── dates.ts          # Formatage des dates (mois + année, en UTC)
│   ├── outline.ts        # Sommaire d'une page : titres de niveau 2 + phrase en gras qui les suit
│   └── projects.ts       # Liste triée des études de cas, identifiants ADR
├── content.config.ts
├── layouts/              # BaseLayout, ProjectLayout (les notes utilisent BaseLayout)
├── components/           # SiteHeader, ProjectCard, ProjectFacts, Outline, Diagram…
└── pages/
    ├── index.astro               # Accroche, chiffres clés, études de cas, méthode, parcours récent, contact
    ├── projects/[slug].astro
    ├── notes/index.astro
    ├── notes/[slug].astro
    ├── how-i-work.astro          # Façon de diriger une équipe tech
    ├── about.astro               # Parcours (expériences + études de cas liées), CV, contact
    └── cv.astro                  # CV imprimable (noindex, hors sitemap), source du PDF
public/
├── cv-jccharlemagne.pdf          # Généré par pnpm cv
├── favicon.svg
├── apple-touch-icon.png          # Généré par pnpm og-image
└── og-default.png                # Image de partage par défaut, générée par pnpm og-image
scripts/
├── og-image.html                 # Source de og-default.png
├── og-image.sh
└── cv.sh                         # Imprime /cv/ en PDF (Chrome headless)
```

## Modèle de contenu

- `experiences` : `company`, `role`, `start`, `end?`.
  - `start` et `end` sont de vraies dates (`z.coerce.date()`, format `2024-03` dans le frontmatter) ;
    `end` absent = poste actuel. Les expériences sont triées par `start` décroissant.
- `projects` : `title`, `summary`, `experience` (référence optionnelle vers `experiences` : un projet perso n'en a pas),
  `role`, `period`, `team`, `stack[]`, `order`, `updated?`, `draft`.
  - `role` et `period` restent propres au projet (ex. projet IdP : fin 2025 → nov. 2026, Lead puis CTO).
  - `period` : texte libre, pour l'affichage uniquement (une formulation approximative vaut mieux qu'une date inventée).
  - `team` : texte libre décrivant la composition (ex. « 6 devs, 1 PM, 1 designer »).
  - `order` : croissant, `1` = la plus pertinente ; non unique, égalité départagée par `title`.
- `notes` : `title`, `summary`, `date`, `updated?`, `tags[]`, `draft`.
  - `summary` obligatoire : sert à la liste `/notes/` et à la meta description.
- `pages` : `title`, `summary` (meta description).
  - `cv.md` ajoute `location`, `skills[]` (`group`, `items[]`, `highlight` pour le thème mis en avant), `education[]` (`degree`, `school`, `period`) et `languages[]` (`name`, `level`) ;
    son texte est le profil du CV. Le CV reprend aussi les expériences et les études de cas publiées :
    relancer `pnpm cv` après chaque changement de contenu.
- `updated` (date optionnelle) : affichée quand un contenu a été relu ou mis à jour.
- Les entrées `draft: true` ne sont jamais publiées.
- Sur l'accueil, les études de cas sont triées par `order` (pertinence), **pas regroupées par entreprise** ; l'entreprise apparaît en petit sur chaque carte.
- La page `about` liste les expériences et, sous chacune, ses études de cas.

## Format d'une étude de cas

Inspiré des ADR, pas d'une étude de cas produit. Une section s'ouvre de préférence par une phrase
en gras : le sommaire « En bref » (composant `Outline`) la reprend sous le titre de la section.

1. Chapeau + fiche (rôle, période, équipe, stack)
2. Contexte
3. Contraintes
4. Options envisagées (tableau pour / contre)
5. Décision et architecture (un schéma SVG)
6. Mise en œuvre / migration
7. Résultats
8. Ce que j'en retiens (ce qui a bien marché / ce que je referais différemment)

Études de cas publiées : **Identity Provider** (SSO Syment / Door-In), **Assistant IA métier**
(ne jamais citer son nom commercial) et **Centre de notifications**. Prochaine : client mail.
Ne pas nommer les collègues (développeurs, PM) : parler de leur rôle.

## Règles de contenu

- Aucune capture d'écran ni code source de l'ancien employeur (droits sur le code, données clients).
  Schémas dessinés par Jean-Cliford et pseudo-code réécrit uniquement.
- Pas de données de clients ou de copropriétaires.
- Ne rien inventer : pas de chiffre, de durée ou de résultat que Jean-Cliford n'a pas donné.

## SEO et partage

- `site` renseigné dans `astro.config` ; `lang="fr"` et URL canonique sur chaque page.
- Sitemap via `@astrojs/sitemap`.
- Balises Open Graph sur chaque page (dans `BaseLayout`), avec une image statique unique (`og-default.png`).
- `og-default.png` et `apple-touch-icon.png` sont générées par `pnpm og-image` (Chrome headless, macOS)
  depuis `scripts/og-image.html` (avec `src/assets/images/portrait.jpg`) et `public/favicon.svg` :
  les régénérer quand le titre, la photo ou la palette change.
- Flux RSS des notes : à ajouter avec la première note publiée, pas avant.

## Contact et mesure d'audience

- Contact : email en clair (`mailto:`), LinkedIn et GitHub. Pas de formulaire, pas d'email masqué.
- **Pas d'analytics** en v1 (zéro JS, pas de bandeau cookies). Si besoin plus tard : solution sans cookies,
  exception à la règle « zéro JS » documentée ici.

## Design

- Sobre, très lisible, mobile d'abord, clair par défaut.
- Direction « fiche d'ingénieur contrastée » (choisie en décembre 2026) :
  - **bandeau sombre** en haut de chaque page (en-tête, et accroche sur l'accueil), le reste sur fond blanc ;
  - **IBM Plex Sans** pour le texte et les titres, **IBM Plex Mono** réservé aux étiquettes
    (navigation, identifiants ADR, statuts, libellés de fiche) ; polices auto-hébergées via Fontsource ;
  - études de cas présentées comme des cartes ADR (`ADR-001`, statut, rôle, période) ;
  - sur l'accueil, une étiquette façon commentaire de code (`// études de cas`) au-dessus de chaque
    titre de section ; les chiffres clés ne reprennent que des faits du parcours.
- Palette **Bleu nuit + cyan**, définie uniquement dans `src/styles/global.css` (variables `--color-*`) :
  bandeau `#0a1a33`, cyan `#5cd3ff` sur le bandeau, bleu `#1769d1` / `#0f52a8` sur fond clair.
  Toute nouvelle couleur passe par une variable et doit garder un contraste WCAG AA (4,5:1 pour le texte).
- Pas de thème sombre en v1, mais ne pas le bloquer : couleurs en variables CSS.
- Schémas SVG **inclus en ligne** et dessinés en `currentColor` (pas de couleurs en dur) pour suivre le thème.
  Un schéma = un fichier dans `src/assets/diagrams/`, inséré avec le composant `Diagram` ; l'étude de cas
  qui l'utilise est alors un fichier `.mdx` (intégration `@astrojs/mdx`). Les classes du SVG sont préfixées
  `d-` pour ne pas hériter des styles globaux (`.label`…).
- Voir aussi `CLAUDE.local.md` (non versionné) pour les références de design.

## Périmètre de la v1

- Accueil, étude de cas **Identity Provider**, `about` (avec le CV).
- `how-i-work` seulement si son texte est prêt.
- Ensuite : notes (et flux RSS), études de cas centre de notifications et client mail.
