---
repo: "KodeStar/audiosilo-meta"
name: "audiosilo-meta"
description: "The open source audiobook database - community-maintained metadata for works, recordings, narrators, series and chapters (CC0). The repo is the database."
readmeQualityOk: true
url: "https://github.com/KodeStar/audiosilo-meta"
language: "Go"
languages: ["Go"]
languagePcts: [89]
topics: ["audiobook", "audiobooks", "audiobookshelf", "cc0", "database", "metadata", "open-data", "sqlite"]
stars: 40
forks: 3
openIssues: 16
closedIssues: 1122
watchers: 0
contributors: 19
recentReleases: 0
createdAt: "2026-07-11T15:57:56Z"
lastCommitAt: "2026-12-16T00:49:05Z"
lastReleaseAt: "2026-07-12T17:09:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 39
maintainers: ["KodeStar", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c2e108e4902404399e2df4d003078c9399dd537f53bd16520fc696d09df3e1b5/KodeStar/audiosilo-meta"
fundingLinks: ["GITHUB:https://github.com/KodeStar"]
discussionCount: 1
---

# audiosilo-meta

> **Use of AI:** AudioSilo is developed by me (a human), with assistance from AI, primarily Claude Code, to help me write, clean up, document, and review the code. That doesn't mean the app is generated on autopilot or "vibe coded". Nothing goes out until I've read it, tested it, and decided it belongs. AI is what lets one person keep up this pace, and I think it's important to disclose that.

[Website](https://audiosilo.app) · [Metadata](https://audiosilo.app/metadata) · [Docs](https://docs.audiosilo.app) · [Discord](https://discord.gg/nFFqRbkRn6) · [Sponsor](https://github.com/sponsors/KodeStar)

The open source community audiobook database behind
[meta.audiosilo.app](https://meta.audiosilo.app) - audiobook metadata, in the open.

**The GitHub repository is the database.** Metadata lives as plain JSON pack
files - many records to a file, addressed by slug range
([PACK-SPEC.md](https://github.com/KodeStar/audiosilo-meta/blob/HEAD/PACK-SPEC.md)) - edited by pull request or issue form, validated
by Go tooling in CI, and compiled into a single SQLite artifact that servers
consume.
