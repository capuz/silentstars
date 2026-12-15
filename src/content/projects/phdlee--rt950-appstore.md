---
repo: "phdlee/RT950-AppStore"
name: "RT950-AppStore"
description: "RT-950 Pro App Store: community apps for the CEC Dock firmware - browse, download, upload"
readmeQualityOk: true
url: "https://github.com/phdlee/RT950-AppStore"
language: "C"
languages: ["C", "Python"]
languagePcts: [57, 29]
stars: 14
forks: 0
openIssues: 9
closedIssues: 5
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2026-12-05T10:05:08Z"
lastCommitAt: "2026-12-15T17:04:29Z"
lastReleaseAt: "2026-12-15T14:46:20Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 42
maintainers: ["phdlee", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/450eeb725314409b64616db3ec32a95b36b0a2441b2dfcae034d3715189e453c/phdlee/RT950-AppStore"
discussionCount: 6
---

# RT-950 App Store

Community apps for the **RT-950 Pro** radio with the **CEC Dock firmware**: browse them on the store page, install them with the
**CEC RT-950 Manager** (Apps → catalogue **App Store**), share your own.

## Upload an app

1. Build your package with the CEC Dock SDK (`make` → `build/yourapp.cpk`). `package.json` decides how it is listed:
   `"categories"`, `"desc"` (one line), `"description"` (40-1000 bytes), `"version"`.
2. Put the `.cpk` into a `.zip` (GitHub issues do not take `.cpk` attachments).
3. Open **[Upload an app](https://github.com/phdlee/RT950-AppStore/blob/HEAD/../../issues/new?template=upload-app.yml)**, drop the zip and up to 6 screenshots, submit.

A GitHub Action checks the package (format, CRC, size, the radio's slot limits), files it under `apps/<name>/<version>/`, makes the
icon PNG from the package, rebuilds `catalog.json` and the page, and answers in the issue. An app belongs to the account that
uploaded it first; only that account (or the store owner) can publish new versions of it.
