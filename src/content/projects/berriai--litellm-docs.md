---
repo: "BerriAI/litellm-docs"
name: "litellm-docs"
description: "The official LiteLLM docs repository"
readmeQualityOk: true
url: "https://github.com/BerriAI/litellm-docs"
homepage: "https://litellm.vercel.app"
language: "JavaScript"
languages: ["JavaScript", "CSS"]
languagePcts: [61, 21]
stars: 59
forks: 489
openIssues: 31
closedIssues: 3
watchers: 0
contributors: 144
recentReleases: 0
createdAt: "2026-04-17T20:04:11Z"
lastCommitAt: "2026-12-01T23:56:13Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 77
undervaluedScore: 43
maintainers: ["moe-berri", "yuneng-berri", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/aaec21bcdc61a0d49468d820f80777897ba0ce6ed681b079445bb794a0793f68/BerriAI/litellm-docs"
---

# litellm-docs

Source for [docs.litellm.ai](https://docs.litellm.ai); the documentation site for [LiteLLM](https://github.com/BerriAI/litellm).

Built with [Docusaurus 3](https://docusaurus.io/).

## Local development

```bash
npm install
npm start
```

Open http://localhost:3000 to see the site with live reload.

## Build

```bash
npm run build
```

Static output goes to `build/`.

The build renders up to four pages and optimizes up to two images at a time to fit the 8 GB Vercel build machine. Set `DOCUSAURUS_SSR_CONCURRENCY` to override page-rendering concurrency when running `npm run build` on a different machine.

## Deploy

Deploys are handled automatically by Vercel on push to `main`.

## Contributing

Edits are welcome via pull request. For substantive content changes, please open an issue first to discuss.

The main LiteLLM repository is at <https://github.com/BerriAI/litellm>.
