---
repo: "FOME-Tech/wiki"
name: "wiki"
description: "FOME Wiki"
readmeQualityOk: true
url: "https://github.com/FOME-Tech/wiki"
homepage: "https://wiki.fome.tech"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [69, 23]
topics: ["fome", "wiki"]
stars: 12
forks: 17
openIssues: 61
closedIssues: 13
watchers: 3
contributors: 20
recentReleases: 1
createdAt: "2022-12-29T19:56:51Z"
lastCommitAt: "2026-12-14T09:58:02Z"
lastReleaseAt: "2026-12-14T09:17:04Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 80
undervaluedScore: 76
maintainers: ["dependabot[bot]", "mck1117", "karniv00l"]
openGraphImageUrl: "https://opengraph.githubassets.com/a575d57b9a2e84eae9b590bde9036ed3a697d0d606deab8a53641922c2f537d3/FOME-Tech/wiki"
---

# Wiki

This is the source code for the FOME Wiki - [wiki.fome.tech](https://wiki.fome.tech).

## Development

FOME Wiki is built using [Docusaurus 3](https://docusaurus.io/).

### Installation

Required [Node.js](https://nodejs.dev/) is defined in [.nvmrc](https://github.com/FOME-Tech/wiki/blob/HEAD/.nvmrc). If you use [nvm](https://github.com/nvm-sh/nvm), run `nvm use` to switch to the correct version.

To install dependencies, run:

```bash
npm install
```

### Local Development

```bash
npm start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

Docusaurus guides: [https://docusaurus.io/docs/category/guides](https://docusaurus.io/docs/category/guides)

#### Lint code

```bash
npm run lint

npm run lint:fix
```

### Build

```bash
npm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Redirection

Some addresses have client-side redirection set up here: [docusaurus.config.ts](https://github.com/FOME-Tech/wiki/blob/HEAD/docusaurus.config.ts) (section `redirects: [...]`).
