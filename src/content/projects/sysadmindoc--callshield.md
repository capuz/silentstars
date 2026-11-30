---
repo: "SysAdminDoc/CallShield"
name: "CallShield"
description: "Open-source spam call and text blocker for Android. GitHub-hosted spam database, no API keys, no subscriptions."
readmeQualityOk: true
url: "https://github.com/SysAdminDoc/CallShield"
homepage: "https://github.com/SysAdminDoc/CallShield/releases"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [85]
topics: ["android", "kotlin", "android-app", "call-blocker", "call-screening", "caller-id", "sms-spam", "spam-blocker"]
stars: 93
forks: 14
openIssues: 16
closedIssues: 25
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2026-03-22T21:14:22Z"
lastCommitAt: "2026-11-30T19:33:43Z"
lastReleaseAt: "2026-04-11T22:29:11Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 92
undervaluedScore: 37
maintainers: ["SysAdminDoc", "yucOx"]
openGraphImageUrl: "https://opengraph.githubassets.com/e2e291a367bab9ec1f22f3a1ef25a2c4e8089318c3af3085068ff397c3cdeb82/SysAdminDoc/CallShield"
discussionCount: 2
---

30+ detection layers with an on-device ML model | 51,519 spam numbers | Real-time caller ID | RCS filter | No API keys




---

CallShield blocks spam calls and flags spam texts with an on-device engine of more than **30 detection layers**. They include a gradient-boosted tree ML scorer, bounded campaign and churn evidence, conservative carrier identity signals, an RCS notification filter and real-time caller ID. Its 51,519-number database sits alongside a trending-numbers feed the app checks every 30 minutes. There are no accounts and no tracking.

The database keeps `data/spam_numbers.json` as a stable legacy GitHub-raw
endpoint for older clients, while current builds bundle a hash manifest and
256 content-addressed shards. The manifest, the legacy database, the trending
feeds and the model weights each carry a detached ECDSA P-256 signature, and the
app refuses any of them that doesn't verify against a key built into it. Devices
fetch only changed shards, check every shard against the signed manifest before
a transactional Room refresh, and fall back to the legacy snapshot when the
shard service is unavailable.

## Screenshots


## Getting Started

1.
