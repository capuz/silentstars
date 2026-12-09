---
repo: "cardmagic/solid-objects-ruby"
name: "solid-objects-ruby"
description: "Fix race conditions on one record in Rails: ordered operations, expiring holds, and durable state in your existing SQL database. A SQL-backed virtual actor library."
readmeQualityOk: true
url: "https://github.com/cardmagic/solid-objects-ruby"
homepage: "https://solidobjects.dev/ruby"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [92]
topics: ["actor-model", "durable-objects", "mysql", "postgresql", "rails", "realtime", "sqlite", "virtual-actors", "concurrency", "race-conditions"]
stars: 40
forks: 0
openIssues: 8
closedIssues: 18
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-06T07:47:59Z"
lastCommitAt: "2026-12-09T17:12:36Z"
lastReleaseAt: "2026-08-09T15:18:24Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 91
undervaluedScore: 38
maintainers: ["cardmagic", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8cc13ab70a7ecd3cb0bdf3d91ee159d9f032fe3c33b6a5a68b4ba1093f5a44a0/cardmagic/solid-objects-ruby"
---

# Solid Objects for Rails

**Open Source Durable Objects in your Rails app.**

Solid Objects is a SQL-backed virtual actor library for Ruby on Rails, with
durable state, ordered operations, and automatic activation. Each actor has a
stable identity, and its state lives in the SQL database that your app already
uses. [Virtual actors in Ruby on Rails](https://github.com/cardmagic/solid-objects-ruby/blob/HEAD/docs/virtual-actors.md) explains the
model.

**Status.** Version 1.0: the public API follows semantic versioning and does
not break before 2.0. [Versioning](https://github.com/cardmagic/solid-objects-ruby/blob/HEAD/docs/versioning.md) gives the limits of the
promise.

**Production use.** One first-party application with more than 100,000 users
runs it in production. That is a count of users, not a measure of load. The
[benchmarks](https://github.com/cardmagic/solid-objects-ruby/blob/HEAD/docs/benchmarks.md) are development measurements.

**It is not** Solid Queue, SolidJS, or the `service_actor` gem, and it is not
affiliated with Rails or Cloudflare.
