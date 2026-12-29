---
repo: "clyso/chorus"
name: "chorus"
description: "s3 multi provider data lifecycle management"
readmeQualityOk: true
url: "https://github.com/clyso/chorus"
homepage: "https://clyso.com/eu/en/products/chorus/"
language: "Go"
languages: ["Go"]
languagePcts: [83]
topics: ["backup", "migration", "rclone", "replication", "s3", "s3-storage", "go"]
stars: 169
forks: 37
openIssues: 88
closedIssues: 126
watchers: 7
contributors: 20
recentReleases: 0
createdAt: "2023-12-12T09:35:18Z"
lastCommitAt: "2026-12-29T13:51:41Z"
lastReleaseAt: "2025-01-22T12:53:19Z"
status: "thriving"
tags: []
healthScore: 88
undervaluedScore: 42
maintainers: ["arttor", "aiivashchenko", "s0nea"]
openGraphImageUrl: "https://opengraph.githubassets.com/36e9a311de8f0725ddee15469550e488f9f37f2436c16d459a4b1f793205c254/clyso/chorus"
discussionCount: 1
---

# Chorus

Chorus is a distributed, vendor-agnostic tool for backup, migration, and routing for Object Storages like S3 or OpenStack Swift. It enables:
 - Faster data transfers between storages using multiple machines.
 - Resumable transfers with checkpointing on failure.
 - Syncing of existing buckets, objects, and metadata (e.g., ACLs) from source to destination.
 - Real-time capture and propagation of bucket/object changes.
 - User-level and bucket-level replication policies.
 - Routing of S3 requests to different storages based on user-defined rules.
 - Diff check to verify data integrity between storages.
 - Reduce downtime up to zero for switching to different storage provider.

Listed features can be configured per S3 user and per bucket with [management CLI](https://github.com/clyso/chorus/blob/HEAD/tools/chorctl), [REST](https://petstore.swagger.io/?url=https://raw.githubusercontent.com/clyso/chorus/refs/heads/main/proto/gen/openapi/chorus/chorus.swagger.json)/[gRPC](https://github.com/clyso/chorus/blob/HEAD/proto/chorus/chorus.proto) API, or [WebUI](https://github.com/clyso/chorus/blob/HEAD/ui/).
