---
repo: "yeehaa123/paperstage"
name: "paperstage"
description: "Presentations in layers, written as markdown"
readmeQualityOk: true
url: "https://github.com/yeehaa123/paperstage"
homepage: "https://paperstage.tech"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [55, 30]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-12-06T16:35:05Z"
lastCommitAt: "2026-12-14T09:55:30Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 48
maintainers: ["yeehaa123"]
openGraphImageUrl: "https://opengraph.githubassets.com/777895cfd27fcfb362f5d3a109cd0d62e4a1fa632f60afcb1d8b29fdaac5075f/yeehaa123/paperstage"
---

# Paperstage

Presentations in layers, written as markdown.

```sh
npm i paperstage
```

A slide replaces the one before it. A paperstage keeps its stage: words and pictures slide in from the edge they belong to, stack, and come off one by one, so the problem can stay in view while the answers arrive, and the detail waits behind a screen until someone asks for it. The source is an ordinary markdown outline that reads well on its own, prints, and plays.

```md
# Own the brain

A cooperative's memory should belong to the cooperative.

## The uneasy trade

When knowledge lives on someone else's platform, you borrow it back.

## What changes

Owned, it can be corrected, verified and kept.

### How that looks in practice

Detail behind the screen, opened on request.
```

## Use

```ts
import { renderPage } from "paperstage";

const html = renderPage(markdown, { stage: "night" });
```
