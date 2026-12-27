---
repo: "cardmagic/solid-objects-js"
name: "solid-objects-js"
description: "Fix race conditions across Node.js processes: ordered operations, expiring holds, and state that survives a restart, in your SQL database. A SQL-backed virtual actor library."
readmeQualityOk: true
url: "https://github.com/cardmagic/solid-objects-js"
homepage: "https://solidobjects.dev/js"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["actor-model", "durable-objects", "mysql", "nodejs", "postgresql", "realtime", "sqlite", "typescript", "virtual-actors", "concurrency"]
stars: 45
forks: 1
openIssues: 8
closedIssues: 31
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-13T07:23:41Z"
lastCommitAt: "2026-12-27T16:42:31Z"
lastReleaseAt: "2026-08-30T03:40:38Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 38
maintainers: ["cardmagic", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2b893cbdeffe3bd84744ec42a0f0d4287f7292629b51f2a169ebf58aca592f7a/cardmagic/solid-objects-js"
---

# Solid Objects for Node and Your Browser

**Open Source Durable Objects in your Node app.**

In a shopping cart, paying twice at the same time is a big problem. The payment provider might time out, and your Node site could be restarting before recovery finishes.

To deal with this safely, you often need logic scattered between 7-10 files like database row locks, Redis locks, delayed jobs, retries, and cleanup code to keep that process straight. They are not all large, but they must agree about the same payment state and failure rules. That coordination is the difficult part.

With Solid Objects, one actor in one file owns each shopping cart's full state and recovery work. Method calls on that object run one at a time, state lives in your existing SQL database, and scheduled recovery resume after restarts.
