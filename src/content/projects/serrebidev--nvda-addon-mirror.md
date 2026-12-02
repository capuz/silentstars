---
repo: "serrebidev/nvda-addon-mirror"
name: "nvda-addon-mirror"
description: "Every NVDA add-on in one self-updating catalog for NVDA's own Add-on Store: the official store, author releases from GitHub and Forgejo, BestMidi, nvda-addons.ru and nvda.es, with VirusTotal scans and a Voice packs tab. Refreshes every half hour. Main repo: git.serrebiradio.com/serrebi/nvda-addon-mirror"
readmeQualityOk: true
url: "https://github.com/serrebidev/nvda-addon-mirror"
homepage: "https://nvda.serrebiradio.com"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 9
forks: 2
openIssues: 2
closedIssues: 109
watchers: 2
contributors: 5
recentReleases: 7
createdAt: "2026-08-27T18:47:58Z"
lastCommitAt: "2026-12-01T23:50:58Z"
lastReleaseAt: "2026-09-24T15:25:08Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 64
maintainers: ["serrebidev"]
openGraphImageUrl: "https://opengraph.githubassets.com/72773278ed46a9dac19f869e574503ffb54ec1c46e1e4b96843f180c3eb9a991/serrebidev/nvda-addon-mirror"
---

# NVDA Add-on Update Mirror

A self-updating mirror of NVDA add-on catalogs, direct author releases, and
explicitly pinned releases, published in the exact wire format NVDA's built-in Add-on Store
consumes. A scheduled run on the owner's server refreshes it every half
hour and publishes it at https://nvda.serrebiradio.com.

Sources:

- **[NV Access Add-on Store](https://github.com/nvaccess/addon-datastore)** —
  the official catalog, including its upstream hashes and VirusTotal results.
- **[bestmidi.com/addons/](https://bestmidi.com/addons/)** — the GitHub-discovered
  "bleeding edge" list (`addons.json`).
- **[nvda-addons.ru](https://nvda-addons.ru/)** — the Russian community catalog
  (`get.php?addonslist`, the same JSON its own TiendaNVDA/Store add-ons use),
  which hosts many add-ons that never publish GitHub releases (synthesizers,
  voice packs, localized forks, etc.).
- **[nvda.es](https://nvda.es/)** with
  **[nvda-addons.org](https://nvda-addons.org/)** as failover — these two domains
  serve the same Spanish-community catalog byte for byte. The mirror monitors
  it for original add-on IDs and drops aliases or add-ons already covered by a
  stronger source.
