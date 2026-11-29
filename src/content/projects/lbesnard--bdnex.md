---
repo: "lbesnard/bdnex"
name: "bdnex"
description: "BDneX - BD metadata scrapper (bedetheque.com, bdfuge...) in ComicRack format for french comics"
readmeQualityOk: true
url: "https://github.com/lbesnard/bdnex"
homepage: "https://lbesnard.github.io/bdnex"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["comics", "metadata", "bd", "cli", "python", "scraper", "bedetheque", "comicinfo", "komga", "parser"]
stars: 18
forks: 2
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2022-07-17T13:20:11Z"
lastCommitAt: "2026-11-29T12:28:20Z"
lastReleaseAt: "2026-11-15T06:03:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 73
maintainers: ["lbesnard", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bebee4352b90eccc012c8527abcd390588e06bb574cdcb4e6ce1c80d36f53641/lbesnard/bdnex"
---

BDneX is a French comics tagger and library manager. **Documentation: <https://bdnex.readthedocs.io/en/latest/>**

> **Warning**
>
> **bdnex is under active development (pre-1.0).** The commands, the configuration file and the library
> database change often, **with breaking changes at any time and no deprecation period**. Some upgrades
> convert the database in place, after which an older bdnex refuses to open it.
>
> Until there is a 1.0 release: **back up your library database before upgrading** (bdnex also keeps `bdnex.sqlite.bak-v<N>` when an upgrade changes it) (`bdnex config --defaults`
> shows where it is), pin the version you install, and read the release notes. bdnex only changes your comic
> files when you ask it to (`write`, `move`, `repair`, or an import that places files); keep a backup of your
> collection as well.
