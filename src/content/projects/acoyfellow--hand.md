---
repo: "acoyfellow/hand"
name: "hand"
description: "Computer use without pixel guessing: code lists what can be clicked, Clef picks, Clairic fills values. Reproducible benchmark."
readmeQualityOk: true
url: "https://github.com/acoyfellow/hand"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [83]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-10-15T09:16:54Z"
lastCommitAt: "2026-12-20T14:57:07Z"
lastReleaseAt: "2026-11-06T11:45:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 50
maintainers: ["acoyfellow"]
openGraphImageUrl: "https://opengraph.githubassets.com/a5ece6f3a8ea0ce53cbed08136f9ee2d0f6c6d6164c54c599a9f6b7819090859/acoyfellow/hand"
---

# hand

> Don't let a model guess pixels. List what can be clicked, and let a small model choose.

hand is a computer-use library for macOS. Code lists the controls on screen. [Clef](https://developers.cloudflare.com/workers-ai/models/clef/), Cloudflare's small decision model, picks one with a probability. hand acts, and Clef checks whether it worked. A larger model is called only when a task needs text that is not in it word for word.

## Quickstart

You need a Mac, [Bun](https://bun.sh) and a Cloudflare account.

**1. Install**

```bash
bun add github:acoyfellow/hand#release
```

The `release` branch holds only the library (`src/`, the helper source, this README). The `main` branch also has the benchmark and the site.

**2. Add your Cloudflare credentials**

hand calls Workers AI through an [AI Gateway](https://developers.cloudflare.com/ai-gateway/).

- **Account id:** in the Cloudflare dashboard, Workers AI > Use REST API.
- **API token:** create one at [dash.cloudflare.com/profile/api-tokens](https://dash.cloudflare.com/profile/api-tokens) with *Workers AI: Read* and *AI Gateway: Run*.
