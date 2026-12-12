---
repo: "jbaruch/speaker-toolkit"
name: "speaker-toolkit"
description: "Agent Skills for conference speakers: ingest your talks into a rhetoric vault, profile your speaking style, create decks and illustrations that match it, publish talk shownotes, and record and edit screencasts, all scored against a Presentation Patterns catalog."
readmeQualityOk: true
url: "https://github.com/jbaruch/speaker-toolkit"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 25
forks: 3
openIssues: 3
closedIssues: 216
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-02-22T06:02:18Z"
lastCommitAt: "2026-12-12T18:53:37Z"
lastReleaseAt: "2026-11-21T22:25:35Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 99
undervaluedScore: 60
maintainers: ["jbaruch", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1d4735454be389505346229d7e9f481f6051fd7bd40e91a64921de31df2da8d1/jbaruch/speaker-toolkit"
---

# Speaker Toolkit

A twelve-skill presentation system for conference speakers: analyze your existing talks to extract your rhetoric patterns, create new presentations that match your documented style, produce the deck illustrations + thumbnail visual layer, publish talk pages to a Jekyll shownotes site, verify a recorded screencast against its storyboard, edit a Camtasia screencast into a finished video, and cut a delivered talk into vertical shorts.

## What's New

- **Cut vertical shorts from a recorded talk.** The new shorts producer finds candidates in the vault analysis and renders 9:16 clips with synced slides, a face-tracked speaker crop, word-by-word captions, and a shownotes QR code. [0.22.0](https://github.com/jbaruch/speaker-toolkit/blob/HEAD/CHANGELOG.md#0220--2026-11-12)
- **ACR only.** The toolkit publishes only as ACR packages, and the Tessl registry no longer receives updates. Install with `acr install github:jbaruch/speaker-toolkit`; Tessl users follow [Moving from Tessl](#moving-from-tessl).
