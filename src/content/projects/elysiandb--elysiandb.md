---
repo: "elysiandb/elysiandb"
name: "elysiandb"
description: "Turn raw JSON into a full backend instantly: zero-config REST API, automatic CRUD endpoints, nested relations, schema inference, authentication and ACL, transactions and JavaScript hooks, on a tailor-made high-performance storage engine. All in one Rust binary."
readmeQualityOk: true
url: "https://github.com/elysiandb/elysiandb"
homepage: "https://elysiandb.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["database", "docker", "http", "key-value", "persistence", "rest-api", "ttl", "tcp", "json", "zero-config"]
stars: 31
forks: 1
openIssues: 8
closedIssues: 102
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2025-09-03T15:44:41Z"
lastCommitAt: "2026-12-25T10:57:14Z"
lastReleaseAt: "2025-11-30T13:12:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 98
undervaluedScore: 60
maintainers: ["taymour"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1049860102/48c4e60a-8eba-4d89-8e89-bb5665bdf0c2"
fundingLinks: ["GITHUB:https://github.com/taymour"]
discussionCount: 0
---

# ElysianDB — Turn Raw JSON into a Full Backend Instantly

ElysianDB is a self-contained backend engine that turns raw JSON into a usable, queryable API in seconds.

It combines automatic REST API generation, advanced querying and indexing, authentication, ACLs, hooks, and an optional KV interface into a single fast binary, on top of its own storage engine designed together with the API.

The goal is simple: remove backend boilerplate so you can focus on shipping features instead of infrastructure.

## Why ElysianDB

Most projects start the same way: define models, write CRUD endpoints, add filters, pagination, authentication, indexing, caching, migrations, and admin tooling.

ElysianDB removes this entire layer.

You send JSON. You get a fully functional backend.

No ORM. No controllers to scaffold. No migrations to write. No schema to maintain unless you explicitly want one.

Here is a related and explicative article https://dev.to/taymour/why-i-built-elysiandb-2f5i

## Storage Engine

ElysianDB runs on its own storage engine, Ariane, designed together with its API. It is the only engine and the default one; the configuration names it `internal`:
