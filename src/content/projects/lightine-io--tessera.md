---
repo: "lightine-io/tessera"
name: "tessera"
description: "A vendor-neutral SDK for reading, validating, and generating identity document data."
readmeQualityOk: true
url: "https://github.com/lightine-io/tessera"
homepage: "https://lightine-io.github.io/tessera/"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [94]
topics: ["android", "icao-9303", "identity-document", "ios", "kotlin", "kotlin-multiplatform", "mrz", "passport"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 10
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-05-04T08:21:44Z"
lastCommitAt: "2026-12-12T18:42:13Z"
lastReleaseAt: "2026-11-01T09:55:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 80
maintainers: ["askerasadov", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/59b316b4f73a72db304e412133cae24841168f421e6c1d1bd3eae7c46f674dd7/lightine-io/tessera"
---

# Tessera

Tessera is a free, open-source SDK that reads, validates, and generates the data in the MRZ (machine-readable zone) of passports, ID cards, and visas, and, as experimental API, the data on a passport's chip over NFC. It runs on Android, iOS, and the JVM. It reports what it read and checked; your app decides what to do with that. The SDK never says a document is valid or genuine: there is no `isValid`, and a result with no failures means only that the checks it ran passed.

It is for developers adding document reading to apps or backends. Documentation: [Start here](https://lightine.youtrack.cloud/articles/TES-A-16). API reference: [lightine-io.github.io/tessera](https://lightine-io.github.io/tessera/) (available from the 1.0.0 release).
