---
repo: "oracle/coherence-js-client"
name: "coherence-js-client"
description: "The Coherence JavaScript Client"
readmeQualityOk: true
url: "https://github.com/oracle/coherence-js-client"
homepage: "https://oracle.github.io/coherence-js-client/"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [50, 41]
topics: ["coherence", "caching", "in-memory", "clustering", "distributed", "data-grid", "scalability", "microservices", "polyglot", "grpc"]
stars: 11
forks: 11
openIssues: 2
closedIssues: 37
watchers: 10
contributors: 1497
recentReleases: 0
createdAt: "2020-06-04T19:12:14Z"
lastCommitAt: "2026-12-29T05:36:40Z"
lastReleaseAt: "2024-10-01T17:41:42Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 97
undervaluedScore: 80
maintainers: ["aseovic"]
openGraphImageUrl: "https://opengraph.githubassets.com/e0086fae428d5822977054ad1361ba27c98203f782272e658556802cd9cf312e/oracle/coherence-js-client"
---

# JavaScript Client for Oracle Coherence

The JavaScript Client for Oracle Coherence allows Node applications to act as
cache clients to a Coherence Cluster using Google's `gRPC` framework for
the network transport.

### Features
* Familiar `Map`-like interface for manipulating entries
* [Near caches](#near-caches) for repeated single-key and bulk reads
* [Read-only Continuous Query Caches](#continuous-query-caches) for local reads of a filtered result
* Cluster-side querying and aggregation of map entries
* Cluster-side manipulation of map entries using `EntryProcessors`
* Registration of listeners to be notified of map mutations

### Requirements
* Coherence CE versions `22.06`, `14.1.2-0-0`, `25.03` or later (or equivalent non-open source editions) with a configured [gRPC Proxy](https://docs.oracle.com/en/middleware/standalone/coherence/14.1.1.2206/develop-remote-clients/using-coherence-grpc-server.html)
* Supported Node.js LTS lines are 22 (`22.12.0` or later), 24, and 26. Use the latest Node 26 LTS patch for new deployments. If your Node.js version is end of life, use an earlier client release that supports it.
