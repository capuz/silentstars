---
repo: "YYxiaoma/PackBreaker"
name: "PackBreaker"
description: "Telegram group https://t.me/+rPle2TSH1eg2ZTA1 Telegram channel https://t.me/PackBreaker"
originalDescription: "Telegram 群组https://t.me/+rPle2TSH1eg2ZTA1 Telegram 频道https://t.me/PackBreaker"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/YYxiaoma/PackBreaker"
language: "Python"
languages: ["Python"]
languagePcts: [83]
stars: 13
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-09-05T13:42:12Z"
lastCommitAt: "2026-12-15T09:53:48Z"
lastReleaseAt: "2026-09-19T07:33:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 55
maintainers: ["YYxiaoma", "526796017"]
openGraphImageUrl: "https://opengraph.githubassets.com/eb37a51b18781b01faf3aa7df6fb229718baff79180395ebb75f959d4fc6f500/YYxiaoma/PackBreaker"
---

## In one sentence

PackBreaker turns the chain of unpacking, searching sites, verifying, reusing, and cross-seeding, which used to be done by hand, into an automated pipeline that is **evidence-based, reviewable, and recoverable**.

It does not guess content from file names. Candidates must pass **piece-level content verification**. When evidence is insufficient, it stops to wait for manual review or blocks the action outright instead of taking a risk.

## Feature overview

| Module | What you can do with it |
| --- | --- |
| **Data unpacking** | Discover videos from media directories or downloader tasks; create manual or monitoring tasks, search candidates across sites, and after review complete verification, materialization, and cross-seeding |
| **Content verification** | Piece-level verification for BitTorrent v1 / v2 / hybrid, covering cross-file pieces, Merkle, padding, and similar scenarios |
| **File reuse** | Prefers Hardlink, uses COPY when necessary; enforces inode isolation before writing to protect source files |
| **Deduplication** | Scan for duplicate videos, verify with full SHA-256, reuse safely after manual confirmation, and estimate reclaimable space |
