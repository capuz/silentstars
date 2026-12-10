---
repo: "ITDOXY/itdoxy.com"
name: "itdoxy.com"
description: "ITDOXY — a Russian-language technical blog about system administration, Linux, Docker, databases, programming, and automation. The site is built with Hugo and PaperMod."
originalDescription: "АЙТИДОКСИ / ITDOXY — русскоязычный технический блог о системном администрировании, Linux, Docker, базах данных, программировании и автоматизации. Сайт на Hugo и PaperMod."
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/ITDOXY/itdoxy.com"
homepage: "https://itdoxy.com"
language: "HTML"
languages: ["HTML", "Python"]
languagePcts: [51, 39]
topics: ["blog", "hugo", "databases", "devops", "docker", "github-actions", "linux", "programming", "russian", "static-site"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2021-08-13T22:28:33Z"
lastCommitAt: "2026-12-10T18:41:14Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 90
undervaluedScore: 74
maintainers: ["Drambluker", "orkhan-d", "AtlantidaCoin"]
openGraphImageUrl: "https://opengraph.githubassets.com/31495713a5b46e7c57d257db01b00c577626df69bc5510d3490e00a08713a6bf/ITDOXY/itdoxy.com"
discussionCount: 0
---

# ITDOXY

A Russian-language technical blog about programming, Linux, system and network administration, and databases. This repository stores the articles in Markdown and the source code of the site built with Hugo and PaperMod.

[Read the blog at ITDOXY.com](https://itdoxy.com/)

## Quick start

Install [Git](https://git-scm.com/) and [Hugo Extended](https://gohugo.io/installation/). GitHub Actions uses Hugo Extended `0.168.0`.

```bash
git clone --recurse-submodules https://github.com/ITDOXY/itdoxy.com.git
cd itdoxy.com
hugo server -D
```

Open [http://localhost:1313/](http://localhost:1313/). The `-D` flag includes drafts in the local preview.

If the repository is already cloned, load the theme from the project root before starting the server.

```bash
git submodule update --init --recursive
```
