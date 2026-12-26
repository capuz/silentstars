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
lastCommitAt: "2026-12-26T20:38:29Z"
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

Solid Objects is a SQL-backed virtual actor library for TypeScript and Node.js,
with durable state, ordered operations, and automatic activation. Each actor
has a stable identity, and its state lives in the SQL database that your app
already uses. [Virtual actors in TypeScript and Node.js](https://github.com/cardmagic/solid-objects-js/blob/HEAD/docs/virtual-actors.md)
explains the model.

**Status.** Version 1.0: the public API follows semantic versioning and does
not break before 2.0. [Versioning](https://github.com/cardmagic/solid-objects-js/blob/HEAD/docs/versioning.md) gives the limits of the
promise.

**Production use.** One first-party application with more than 100,000 users
runs it in production. That is a count of users, not a measure of load. The
[benchmark guide](https://github.com/cardmagic/solid-objects-js/blob/main/docs/benchmarks.md)
lists the measured releases, environments and durability settings. Reports are
published independently of package versions.

**It is not** Solid Queue, SolidJS, or the `service_actor` gem, and it is not
affiliated with Rails or Cloudflare.
