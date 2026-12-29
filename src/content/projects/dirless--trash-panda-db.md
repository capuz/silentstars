---
repo: "dirless/trash-panda-db"
name: "trash-panda-db"
description: "Pure Crystal embedded SQL database with Raft replication and crystal-db compatibility. No C bindings."
readmeQualityOk: true
url: "https://github.com/dirless/trash-panda-db"
language: "Crystal"
languages: ["Crystal"]
languagePcts: [99]
stars: 5
forks: 0
openIssues: 2
closedIssues: 253
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-19T00:13:23Z"
lastCommitAt: "2026-12-29T08:06:17Z"
lastReleaseAt: "2026-05-24T15:35:11Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 60
maintainers: ["weirdbricks"]
openGraphImageUrl: "https://opengraph.githubassets.com/82a415c2391fd3b385abacc2dc9abb3e49d9f6aa55f691f86d66f0f9e278e4f5/dirless/trash-panda-db"
---

# TrashPandaDB

A pure Crystal embedded SQL database with Raft replication and [crystal-db](https://github.com/crystal-lang/crystal-db) compatibility.

- No C bindings
- No system library dependencies (beyond libpcre2 for Crystal itself)
- Embedded use via `crystal-db` driver, or standalone replicated cluster via TCP

---

## Table of Contents

- [Embedded Use](#embedded-use)
- [SQL Support](#sql-support)
- [Storage](#storage)
- [Raft Replication](#raft-replication)
  - [Standalone Server](#standalone-server)
  - [Transport Encryption](#transport-encryption)
  - [Client API Authentication](#client-api-authentication)
  - [Peer Discovery](#peer-discovery)
  - [DNS Peer Discovery](#dns-peer-discovery)
  - [Expanding the Cluster](#expanding-the-cluster)
  - [Durability Guarantees](#durability-guarantees)
  - [Manual Snapshot Backup](#manual-snapshot-backup)
  - [Client API](#client-api)
- [Installing](#installing)
- [Building](#building)
- [Testing](#testing)
  - [Load Testing](#load-testing)

---

## Embedded Use

Add to `shard.yml`:

```yaml
dependencies:
  trash-panda-db:
    github: dirless/trash-panda-db
    version: "~> 0.8"
```
