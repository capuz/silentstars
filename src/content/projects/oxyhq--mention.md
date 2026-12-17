---
repo: "OxyHQ/Mention"
name: "Mention"
description: "Mention: a social network connected to the Fediverse and Bluesky. Web and Android."
readmeQualityOk: true
url: "https://github.com/OxyHQ/Mention"
homepage: "https://mention.org"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["social-network", "expo", "oxy", "react-native", "typescript", "app", "activitypub", "atproto", "fediverse", "mastodon"]
stars: 7
forks: 1
openIssues: 35
closedIssues: 139
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2024-12-07T01:41:02Z"
lastCommitAt: "2026-12-17T09:40:17Z"
lastReleaseAt: "2026-12-13T20:13:57Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 96
undervaluedScore: 87
maintainers: ["NateIsern", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/899773466/016bf854-8b7a-4064-ae29-9c8a5e7253dc"
fundingLinks: ["GITHUB:https://github.com/OxyHQ", "CUSTOM:https://oxy.so"]
discussionCount: 1
---

One account and one feed, reaching Mastodon and the wider Fediverse.

Mention's source code is publicly available under [Breathe 1.0](https://github.com/OxyHQ/Mention/blob/HEAD/LICENSE),
Oxy's own source-available license. See [License](#license) for usage terms.

---

### What is in this repository

One Bun workspace holding the whole product: a client written in Bloom's own language that compiles to the web and Android from a single codebase, an Express API that also serves the web shell and the federation endpoints, the shared type contracts both sides compile against, and a remote MCP server so an AI assistant can read and post with your permission.

Mention owns posts, feeds, engagement, notifications, its own mutes and its federation state. It does not own you.

### How it fits the Oxy platform

Identity, sessions and the social graph come from [**oxy**](https://github.com/OxyHQ/oxy), the platform every Oxy app stands on. The client reads one `OxyAccount` from oxy's Bloom packages, the backend verifies requests with `@oxy.so/core/server`, and neither side hand rolls a token parser.

The interface is built with [**Bloom**](https://github.com/OxyHQ/Bloom).
