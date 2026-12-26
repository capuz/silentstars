---
repo: "oracle/coherence-js-client"
name: "coherence-js-client"
description: "The Coherence JavaScript Client"
readmeQualityOk: true
url: "https://github.com/oracle/coherence-js-client"
homepage: "https://oracle.github.io/coherence-js-client/"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [63, 34]
topics: ["coherence", "caching", "in-memory", "clustering", "distributed", "data-grid", "scalability", "microservices", "polyglot", "grpc"]
stars: 11
forks: 11
openIssues: 17
closedIssues: 22
watchers: 11
contributors: 1498
recentReleases: 0
createdAt: "2020-06-04T19:12:14Z"
lastCommitAt: "2026-12-26T20:44:45Z"
lastReleaseAt: "2024-10-01T17:41:42Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 64
undervaluedScore: 57
maintainers: ["aseovic", "vasac", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ae3fc2aeebdcc2d782ecfb1419fb32537c189eaa9fa380ade8bf75bff77e52d9/oracle/coherence-js-client"
---

# JavaScript Client for Oracle Coherence

The JavaScript Client for Oracle Coherence allows Node applications to act as
cache clients to a Coherence Cluster using Google's `gRPC` framework for
the network transport.

### Features
* Familiar `Map`-like interface for manipulating entries
* Cluster-side querying and aggregation of map entries
* Cluster-side manipulation of map entries using `EntryProcessors`
* Registration of listeners to be notified of map mutations

### Requirements
* Coherence CE versions `22.06`, `14.1.2-0-0`, `25.03` or later (or equivalent non-open source editions) with a configured [gRPC Proxy](https://docs.oracle.com/en/middleware/standalone/coherence/14.1.1.2206/develop-remote-clients/using-coherence-grpc-server.html)
* Supported Node.js LTS lines are 22 (`22.12.0` or later), 24, and 26. Use the latest Node 26 LTS patch for new deployments. If your Node.js version is end of life, use an earlier client release that supports it.

### Usage

Before testing the library, you must ensure a Coherence cluster is available.  For local development, we recommend using the Coherence CE Docker image; it contains everything necessary for the client to operate correctly.
