---
repo: "Univerweb/univerweb.dz"
name: "univerweb.dz"
description: "The Univerweb's website built with Nuxt and ❤️"
readmeQualityOk: true
url: "https://github.com/Univerweb/univerweb.dz"
homepage: "https://univerweb.dz"
language: "Vue"
languages: ["Vue"]
languagePcts: [81]
topics: ["nuxt3", "vue3", "webdesign"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2020-03-15T21:41:24Z"
lastCommitAt: "2026-12-29T12:52:23Z"
lastReleaseAt: "2023-12-12T09:05:35Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 89
undervaluedScore: 80
maintainers: ["HoussemNedjar"]
openGraphImageUrl: "https://opengraph.githubassets.com/eff50cd6bb876e6201fef77b744af7916c5c1d93da2a4a0d59575788052cbfdc/Univerweb/univerweb.dz"
---

# univerweb.dz

Code source du site d’[Univerweb](https://univerweb.dz/), agence web à Alger :
Nuxt 4, Vue 3 et TypeScript, contenu en YAML et Markdown via `@nuxt/content`,
en français, anglais et arabe. Le site est généré en statique et déployé par
GitHub Actions.

## Prérequis

- Node 26
- pnpm, seul gestionnaire de paquets du projet (ni npm, ni yarn)
- un fichier `.env` avec les variables lues dans `runtimeConfig.public` de
  `nuxt.config.ts` (`BASE_URL`…)

## Commandes

```bash
pnpm install       # dépendances
pnpm dev           # serveur de développement (http://localhost:3001)
pnpm generate      # build statique de production, dans .output/public
pnpm lint          # ESLint
pnpm lint:css      # Stylelint (SCSS)
pnpm format:check  # Prettier (SCSS)
pnpm test:a11y     # accessibilité (axe) sur le site généré
```

## Contribuer

Les conventions du projet (code, styles, contenu, traductions, versions et
déploiement) sont décrites dans [`CLAUDE.md`](https://github.com/Univerweb/univerweb.dz/blob/HEAD/CLAUDE.md). Chaque PR vers `main`
passe le contrôle « Vérifications » : lint, types, génération et accessibilité.
