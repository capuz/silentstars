---
repo: "MotleyAI/slayer"
name: "slayer"
description: "An embeddable, expressive semantic layer for AI agents and humans"
readmeQualityOk: true
url: "https://github.com/MotleyAI/slayer"
homepage: "https://motley.ai/slayer"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["semantic-layer"]
stars: 369
forks: 46
openIssues: 9
closedIssues: 38
watchers: 1
contributors: 9
recentReleases: 0
createdAt: "2026-03-17T07:40:08Z"
lastCommitAt: "2026-12-21T14:42:33Z"
lastReleaseAt: "2026-05-07T09:12:45Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 32
maintainers: ["ZmeiGorynych", "claude", "whimo"]
openGraphImageUrl: "https://opengraph.githubassets.com/4988b941b7095a52494b31438f2288abad6f38fb8ff3a90d5ead5f8538d0f586/MotleyAI/slayer"
discussionCount: 5
---

# SLayer

An expressive, embeddable semantic layer for AI agents and humans.

> **Upgrading from 1.x?** See [Upgrading to 2.0](https://docs.motley.ai/slayer/upgrading/2.0/) for every breaking change and how to migrate.

SLayer enables AI-powered data analytics on top of your warehouse. SLayer gives agents a governed, shared surface through which they access your data and metrics instead of writing raw SQL, so you get reliable answers.

SLayer handles database connectivity (read-only), SQL translation, common data transformations, and row-level security, so LLMs and humans don't have to. Manage definitions easily with an agent or by yourself.

SLayer is an implementation of [Apache Ossie](https://github.com/apache/ossie), the open standard for semantic models. Ossie models work with SLayer as is. More on [Ossie compliance](https://docs.motley.ai/slayer/interfaces/ossie-compliance/).

SLayer is at the core of [Motley](https://motley.ai) and is maintained with ♡ by the same team.

## How SLayer is different

### From agents writing SQL

LLMs can write SQL. It usually works well enough for a demo, but with business data things soon become complicated:
