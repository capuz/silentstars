---
repo: "juju35/homeassistant-projects"
name: "homeassistant-projects"
description: "Showcase site for my Home Assistant custom integrations and Lovelace cards: screenshots and animations in light and dark themes, documentation from each README, one-click HACS install."
readmeQualityOk: true
url: "https://github.com/juju35/homeassistant-projects"
homepage: "https://juju35.github.io/homeassistant-projects/"
language: "Astro"
languages: ["Astro"]
languagePcts: [49]
topics: ["astro", "custom-component", "documentation", "github-pages", "hacs", "home-assistant", "home-assistant-integration", "home-automation", "homeassistant", "lovelace"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-10-30T21:50:26Z"
lastCommitAt: "2026-12-19T09:33:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 59
maintainers: ["juju35", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/be00407dabddf3bf1fb9ac31811982a541564a29741e67302708151c0e588362/juju35/homeassistant-projects"
---

# Home Assistant projects

Showcase site for my Home Assistant custom integrations and Lovelace cards.

Live site: https://juju35.github.io/homeassistant-projects/

## How it works

The site is a static [Astro](https://astro.build) site. Every project is an entry of `src/data/projects.yaml`:

- `slug`: the repository name (`github.com/juju35/<slug>`); when a repository is renamed, add its former name to `renamed` in `astro.config.mjs` so its old page redirects to the new one
- `title`: the display name
- `kind`: `card` or `integration`
- `withCard`: for an integration, whether it ships its own Lovelace card
- `category`: the id of one of the `categories` declared at the top of the file
- `icon`: an MDI icon export name from [`@mdi/js`](https://pictogrammers.com/library/mdi/), e.g.
