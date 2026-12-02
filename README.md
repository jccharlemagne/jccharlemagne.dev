# jccharlemagne.dev

Portfolio technique de Jean-Cliford CHARLEMAGNE, lead engineer et architecte logiciel, CTO en 2026.

Site statique construit avec [Astro](https://astro.build), sans JavaScript côté client, déployé sur Vercel.
Les études de cas et les notes sont des fichiers Markdown dans `src/content/`.

## Développement

Prérequis : Node 24 (voir `.nvmrc`) et pnpm (via corepack).

```bash
pnpm install
pnpm dev
```

Le build (`pnpm build`) vérifie les types avec `astro check` avant de générer le site dans `dist/`.

Les messages de commit suivent [Conventional Commits](https://www.conventionalcommits.org/), vérifiés par commitlint.
