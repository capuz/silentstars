---
repo: "GeiserX/Wayback-Archive"
name: "Wayback-Archive"
description: "Wayback Machine downloader: rescue a whole website from web.archive.org as a working offline copy"
readmeQualityOk: true
url: "https://github.com/GeiserX/Wayback-Archive"
homepage: "https://geiserx.github.io/Wayback-Archive/"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["archive", "offline-browsing", "static-site-generator", "wayback-machine", "web-archiving", "web-scraping", "website-downloader", "cdn", "content-preservation", "digital-preservation"]
stars: 55
forks: 11
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-12-11T20:01:44Z"
lastCommitAt: "2026-12-27T18:28:33Z"
lastReleaseAt: "2026-08-19T22:53:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 97
undervaluedScore: 56
maintainers: ["GeiserX", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1114732335/645975ce-c948-45bf-a695-7c9cbeffe2ad"
fundingLinks: ["GITHUB:https://github.com/GeiserX", "BUY_ME_A_COFFEE:https://buymeacoffee.com/geiser", "THANKS_DEV:https://thanks.dev/u/gh/geiserx"]
---

---

Wayback-Archive saves a website from the [Wayback Machine](https://web.archive.org/) in a folder that you can open offline. Give it the address of the site to get its newest good capture, or add a date. At the end it names the file to open.

## Quick start

You need Python 3.10 or newer and [pipx](https://pipx.pypa.io/stable/installation/).

```bash
pipx install wayback-archive
wayback-archive --version
```

If the command is not found, run `pipx ensurepath` and open a new terminal. Then save a whole site:

```bash
wayback-archive example.com -o my_website
```

Save one page and its files:

```bash
wayback-archive example.com/about --single-page -o page
```

Try 50 files first, then resume without the limit:

```bash
wayback-archive example.com --max-files 50 -o trial
wayback-archive example.com -o trial
```

### Run with Docker

On macOS or Linux, this tries 50 files of one capture without installing Python:

```bash
mkdir -p output
docker run --rm --user "$(id -u):$(id -g)" -v "$PWD/output:/output" \
  drumsergio/wayback-archive:1.7.0 \
  "https://web.archive.org/web/20051231235226/http://www.python.org/" --max-files 50
```
