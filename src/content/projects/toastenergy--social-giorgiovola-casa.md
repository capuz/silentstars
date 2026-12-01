---
repo: "ToastEnergy/social.giorgiovola.casa"
name: "social.giorgiovola.casa"
description: "random website to shitpost with our friends"
readmeQualityOk: true
url: "https://github.com/ToastEnergy/social.giorgiovola.casa"
homepage: "https://social.giorgiovola.casa"
language: "TypeScript"
languages: ["TypeScript", "Svelte"]
languagePcts: [72, 25]
topics: ["sveltekit"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 13
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2023-07-26T18:24:25Z"
lastCommitAt: "2026-12-01T21:50:46Z"
lastReleaseAt: "2026-11-18T16:33:11Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 98
maintainers: ["chickenmatty", "ssebastianoo", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/649f48733342a8518057868cad9a3024004aead84136c9140ddd7dc56044f4ba/ToastEnergy/social.giorgiovola.casa"
---

self-hosted social network

## running with Docker

```
docker compose up -d
```

That's it: the database is created and migrated automatically on every start. The app listens on port `7777` at http://localhost:7777 (only on localhost by default, see `BIND_ADDRESS`). The first account signs up without an invite; everyone after that needs one (see [invites](#invites)).

To customize settings, copy `.env.example` to `.env` (docker compose picks it up automatically) and edit it:
