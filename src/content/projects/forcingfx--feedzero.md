---
repo: "forcingfx/feedzero"
name: "feedzero"
description: "Privacy-first RSS reader — local-first, encrypted, self-hostable"
readmeQualityOk: true
url: "https://github.com/forcingfx/feedzero"
homepage: "https://feedzero.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
stars: 12
forks: 4
openIssues: 4
closedIssues: 26
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-09T14:08:22Z"
lastCommitAt: "2026-12-16T09:06:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 59
maintainers: ["forcingfx", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/538c692c47169c7905d53bc4e36b7708b26a4dadb2bbdbf1b0050c7088843378/forcingfx/feedzero"
---

# FeedZero

A privacy-first RSS reader that runs entirely in your browser. No accounts, no tracking, no analytics — your reading habits stay yours.

- Subscribes to RSS, Atom, and JSON Feed sources
- Stores all data encrypted in your browser (AES-GCM-256)
- Optionally syncs across devices with end-to-end encryption
- Extracts full article text when feeds provide only summaries
- Works offline after first load

## Use it

**Hosted** — open **[my.feedzero.app](https://my.feedzero.app)**. Nothing to install.

**Run your own** — one Docker command:

```bash
docker run -p 3000:3000 -v feedzero:/data ghcr.io/forcingfx/feedzero:latest
```

Open <http://localhost:3000>. Data persists in the `feedzero` volume; the image is on [GitHub Packages](https://github.com/forcingfx/feedzero/pkgs/container/feedzero).

**Run it on a server** with your own domain and automatic HTTPS — see **[Self-hosting](https://github.com/forcingfx/feedzero/blob/HEAD/docs/self-hosting.md)** (a Compose stack with Caddy, three commands).

Either self-host path unlocks every Personal feature for free.

## Privacy Model

FeedZero minimizes server-side data exposure:
