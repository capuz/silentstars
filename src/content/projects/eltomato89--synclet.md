---
repo: "eltomato89/synclet"
name: "synclet"
description: "Self-hosted file sync: your folder stays a normal folder. Web, desktop and mobile clients."
readmeQualityOk: true
url: "https://github.com/eltomato89/synclet"
language: "TypeScript"
languages: ["TypeScript", "Swift", "C#"]
languagePcts: [40, 24, 22]
stars: 14
forks: 1
openIssues: 3
closedIssues: 89
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-15T14:50:02Z"
lastCommitAt: "2026-12-27T18:27:10Z"
lastReleaseAt: "2026-11-30T14:03:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 55
maintainers: ["eltomato89"]
openGraphImageUrl: "https://opengraph.githubassets.com/2158bdd395dbbc05fe41f4064f7be3b3b29ba0347c475828765988f1dd32e990/eltomato89/synclet"
discussionCount: 0
---

# Synclet

**A cloud drive for your own server that leaves your files exactly as they are.**

Synclet turns a folder on your server into a cloud drive you can use from the browser, your Mac, your iPhone and your Android phone. Underneath it's still just a folder: no blobs in a database, no metadata files in your folders. Stop using Synclet tomorrow and your files are exactly where you left them.

## Why Synclet?

- **Plain files, always.** Synclet works with the files already on your disk. Change something over SMB or in a shell and Synclet picks it up. Rename it in the app and it's renamed on disk.
- **Apps that feel at home.** Your files show up in Finder, in the iOS Files app and in Android's file picker, and download only when you open them.
- **Made for sharing at home.** Shared folders for the family and the NAS shares you already have, with read or write access per person or group.
- **One small stack.** Server, worker, PostgreSQL and Caddy in one Docker Compose file. Updates are a version bump.
