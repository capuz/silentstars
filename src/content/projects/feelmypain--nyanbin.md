---
repo: "feelmypain/nyanbin"
name: "nyanbin"
description: "Nyanbin — encrypted notes and files with a tiny bit of magic. Client-side AES-256-GCM, burn-after-reading, kawaii blue UI."
readmeQualityOk: true
url: "https://github.com/feelmypain/nyanbin"
homepage: "https://nyan.ist"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [35, 32]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 23
recentReleases: 0
createdAt: "2026-08-14T03:56:53Z"
lastCommitAt: "2026-12-22T12:55:30Z"
lastReleaseAt: "2026-09-01T04:28:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 50
maintainers: ["feelmypain"]
openGraphImageUrl: "https://opengraph.githubassets.com/e497c2c01cc542db485bc84136292cd5fbe435c922439bd9c94702126e25cc8c/feelmypain/nyanbin"
---

# Nyanbin

Nyanbin is a pastebin for encrypted notes and files that you can run on your own server. The browser or the `nyanbin` command encrypts a note before sending it, so the server never sees what is in it. Every note expires, and it can end earlier, after a set number of reveals.

The official instance is [nyan.ist](https://nyan.ist). To run your own, follow the [quick start](#quick-start), then read [Before you go public](#before-you-go-public). Nyanbin has not been audited independently; the [security model](#security-model) says what it protects and what it does not.
