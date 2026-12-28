---
repo: "tharun-37/moviesda-stremio-addon"
name: "moviesda-stremio-addon"
description: "Stremio addon for Moviesda Tamil movies with global domain config"
readmeQualityOk: true
url: "https://github.com/tharun-37/moviesda-stremio-addon"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 12
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-18T07:52:10Z"
lastCommitAt: "2026-12-28T16:13:34Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 34
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/91ba92d6f783c29a137a343da21af23ec951ff9780ce0ea718aff642a17da4c0/tharun-37/moviesda-stremio-addon"
---

# Moviesda + IsaiDub Addon (Stremio & Nuvio)

One shared install URL for all users, with one owner-controlled global config. There is no per-user domain configuration. A single `main` branch serves both Stremio and Nuvio.

## Hosted install

- **One shared install page:** <https://YOUR-NAME.liveme.page/>
- **Stremio manifest:** <https://YOUR-NAME.liveme.page/manifest.json>
- **Nuvio manifest:** <https://YOUR-NAME.liveme.page/nuvio/manifest.json>

The install page shows the domains currently in use and has a single "Install in Stremio" button for all users. After installing, Moviesda/IsaiDub streams appear under normal Stremio/Cinemeta movie and series search results, like Torrentio.

## Change domains for everyone

Edit [`config.json`](https://github.com/tharun-37/moviesda-config/blob/main/config.json) in the public `moviesda-config` repo and commit to `main`:

```json
{
  "domain": "moviesda38.com",
  "dubbedDomain": "isaidubmovies.com",
  "latestYear": 2026,
  "latestUrl": "/moviesda-tamil-movies-2026/"
}
```
