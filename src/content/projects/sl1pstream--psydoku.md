---
repo: "sl1pstream/psydoku"
name: "psydoku"
description: "A place where I can re-design my fork of Komikku without being too tethered by the formatting, etc. Bridges the integration branch from komikku-testing and makes branding changes that (hopefully) survive future updates, etc"
readmeQualityOk: true
url: "https://github.com/sl1pstream/psydoku"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [98]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 7
recentReleases: 5
createdAt: "2026-12-15T20:34:14Z"
lastCommitAt: "2026-12-27T18:14:12Z"
lastReleaseAt: "2026-12-24T20:27:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 80
undervaluedScore: 52
maintainers: ["sl1pstream"]
openGraphImageUrl: "https://opengraph.githubassets.com/1a76306029bed2b6221a77d23573880dba73b9124a635fa3452f2ca538a9242d/sl1pstream/psydoku"
fundingLinks: ["GITHUB:https://github.com/cuong-tran"]
---

*Requires Android 8.0 or higher.*

A free and open source manga reader, based on [Komikku](https://github.com/komikku-app/komikku) (itself based on TachiyomiSY & Mihon/Tachiyomi). Psydoku is a downstream rebrand of [sl1pstream/komikku-testing](https://github.com/sl1pstream/komikku-testing): its `main` branch bridges in that fork's `integration/search-trackers` branch and layers Psydoku branding (application id `app.psydoku`, name and icon) on top via a product flavor and resource overlay.

## Download

Signed test builds are built from this repository's `main` branch (`./gradlew assemblePsydokuReleaseTest`, then signed — see *Building* below). Signed APKs are published on the [Releases page](https://github.com/sl1pstream/psydoku/releases).
