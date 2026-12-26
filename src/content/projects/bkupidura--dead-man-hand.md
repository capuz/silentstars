---
repo: "bkupidura/dead-man-hand"
name: "dead-man-hand"
description: "DMH will execute action when you will not be able to. Dead-man-switch software with privacy in mind."
readmeQualityOk: true
url: "https://github.com/bkupidura/dead-man-hand"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["golang", "privacy"]
stars: 388
forks: 18
openIssues: 1
closedIssues: 2
watchers: 3
contributors: 2
recentReleases: 1
createdAt: "2025-04-14T20:52:05Z"
lastCommitAt: "2026-12-26T09:29:21Z"
lastReleaseAt: "2026-11-20T16:03:28Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 31
maintainers: ["bkupidura"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ce84e1ee94b517c56334d18a07e106c8805e1d70941ca8520a6dc8cca4948a7/bkupidura/dead-man-hand"
---

# Idea
Dead-Man-Hand will execute pre-added actions when you will no longer be "available".

**All actions are encrypted and when properly configured nobody will be able to get action details until you are dead.**

Main goal of `DMH` is to ensure that actions can be executed only when you are dead. And before that time, every action should be confidential - even for people who have access to `DMH`.

# Features
- Privacy focused - even with access to `DMH` you will not be able to see action details.
- Post-quantum ready - actions and `vault` secrets are encrypted with hybrid post-quantum (ML-KEM-768 + X25519) keys.
- Tested - almost 100% code covered by unit tests and integration tests.
- Small footprint (less than 20MB of RAM needed)
- Multiple action execution methods (`json_post`, `bulksms`, `mail`, `exec`)
- Built-in authentication (bearer tokens and signed URLs) for the HTTP API
