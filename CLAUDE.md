# jccharlemagne.dev — Portfolio de Jean-Cliford CHARLEMAGNE

Portfolio technique et site personnel de Jean-Cliford CHARLEMAGNE, CTO hands-on / Head of Engineering
(Symfony, DDD, CQRS, architecture hexagonale). Le site doit rester simple à maintenir :
ajouter une étude de cas ou une note = ajouter un fichier Markdown.

## Cible et positionnement

- Postes visés : Head of Engineering / CTO hands-on sur un produit SaaS ou PaaS B2B ; ouvert aux postes Staff / Lead.
- Lecteurs : recruteurs tech, CTO, fondateurs. Ils doivent comprendre comment Jean-Cliford raisonne, pas seulement ce qu'il a livré.
- Le site est lui-même une démonstration technique : code propre, build rapide, pas de sur-ingénierie.

## Choix techniques

- **Astro 7**, génération statique, aucun JavaScript côté client sauf besoin explicite.
- Contenus en **content collections** déclarées dans `src/content.config.ts` (loader `glob`, schémas `astro/zod`).
- Hébergement **Vercel** (plan Hobby, usage personnel), déploiement automatique sur push de `main`, previews par branche.
- Domaine : **jccharlemagne.dev** (redirection `www` → domaine principal).

## Langue

- Contenu en **français**.
- URL en **anglais** : `/projects/`, `/notes/`, `/about`, `/how-i-work`.
- Une version anglaise du contenu est envisageable plus tard : ne pas fermer la porte (pas de texte en dur dans les composants quand c'est évitable).

## Structure

```
src/
├── content/
│   ├── experiences/      # Une expérience pro par fichier (entreprise, rôle, dates)
│   ├── projects/         # Études de cas
│   └── notes/            # Formats courts : choix techniques, retours d'expérience
├── content.config.ts
├── layouts/              # BaseLayout, ProjectLayout
├── components/           # ProjectCard, ProjectFacts, Diagram…
└── pages/
    ├── index.astro               # Pitch + études de cas
    ├── projects/[slug].astro
    ├── notes/index.astro
    ├── notes/[slug].astro
    ├── how-i-work.astro          # Façon de diriger une équipe tech
    └── about.astro               # Parcours (expériences + études de cas liées), CV, contact
public/
├── cv-jccharlemagne.pdf
└── diagrams/                     # Schémas SVG
```

## Modèle de contenu

- `experiences` : `company`, `role`, `start`, `end?` (vide = poste actuel).
- `projects` : `title`, `summary`, `experience` (référence optionnelle vers `experiences` : un projet perso n'en a pas),
  `role`, `period`, `team`, `stack[]`, `order`, `draft`.
  `role` et `period` restent propres au projet (ex. projet IdP : début 2026 → nov. 2026, Lead puis CTO).
- `notes` : `title`, `date`, `tags[]`, `draft`.
- Les entrées `draft: true` ne sont jamais publiées.
- Sur l'accueil, les études de cas sont triées par `order` (pertinence), **pas regroupées par entreprise** ; l'entreprise apparaît en petit sur chaque carte.
- La page `about` liste les expériences et, sous chacune, ses études de cas.

## Format d'une étude de cas

Inspiré des ADR, pas d'une étude de cas produit :
1. Chapeau + fiche (rôle, période, équipe, stack)
2. Contexte
3. Contraintes
4. Options envisagées (tableau pour / contre)
5. Décision et architecture (un schéma SVG)
6. Mise en œuvre / migration
7. Résultats
8. Ce que j'en retiens (ce qui a bien marché / ce que je referais différemment)

Première étude de cas : **Identity Provider** (SSO Syment / Door-In). Prochaines : centre de notifications, client mail.

## Règles de contenu

- Aucune capture d'écran ni code source de l'ancien employeur (droits sur le code, données clients).
  Schémas dessinés par Jean-Cliford et pseudo-code réécrit uniquement.
- Pas de données de clients ou de copropriétaires.
- Ne rien inventer : pas de chiffre, de durée ou de résultat que Jean-Cliford n'a pas donné.

## Design

- Sobre, très lisible, mobile d'abord, clair par défaut.
- Voir aussi `CLAUDE.local.md` (non versionné) pour les références de design.
