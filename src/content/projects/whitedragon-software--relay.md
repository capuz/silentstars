---
repo: "whitedragon-software/relay"
name: "relay"
description: "A single-file Cloudflare Worker that forwards and rewrites web pages so they load through your own domain — links, forms, scripts, and stylesheets included."
readmeQualityOk: true
url: "https://github.com/whitedragon-software/relay"
homepage: "https://whitedragon.software"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["bypass-censorship", "cloudflare", "cloudflare-worker", "proxy", "html", "javascript"]
stars: 9
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-08-13T09:54:11Z"
lastCommitAt: "2026-12-20T14:54:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 52
maintainers: ["whitedragon303", "silverdragon303", "whitedragon-one"]
openGraphImageUrl: "https://opengraph.githubassets.com/b888509a44d0b6aa9987a9da6a6fa231c87e15da2460fc3abeeaa48cf4d60b7c/whitedragon-software/relay"
---

# Relay

A single-file Cloudflare Worker that proxies web pages through your own
domain: links, forms, scripts, cookies, logins, WebSockets and client-side
navigation stay on the relay instead of escaping to the real site.

```
https://relay.<username>.workers.dev/https://example.com/page?x=1
```

- `_worker.js`: the Worker. Single file, no build step, no dependencies.
- `wrangler.jsonc`: deploy config — Worker name `relay`, entry point `_worker.js`.
- `README.md`: this file.
- `CHANGELOG.md`: what changed in each version.
- `CHECKLIST.md`: the full tiered test checklist, from ordinary sites to complex ones.
- `archive/`: previous versions of the worker, kept for reference.
- `docs/`: screenshots used in this README.

---

## Deploy

From the folder containing `_worker.js` and `wrangler.jsonc`:

```
npx wrangler deploy
```
