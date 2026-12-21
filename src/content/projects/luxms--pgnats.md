---
repo: "luxms/pgnats"
name: "pgnats"
description: "PostgreSQL extension for NATS messaging"
readmeQualityOk: true
url: "https://github.com/luxms/pgnats"
homepage: "https://luxms.github.io/pgnats/"
language: "Rust"
languages: ["Rust"]
languagePcts: [75]
topics: ["extension", "nats", "postgres", "rust"]
stars: 43
forks: 5
openIssues: 0
closedIssues: 14
watchers: 3
contributors: 4
recentReleases: 4
createdAt: "2024-10-24T07:51:35Z"
lastCommitAt: "2026-12-21T14:41:53Z"
lastReleaseAt: "2026-12-08T21:25:44Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 64
maintainers: ["deem0n", "mrayva", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/43079c140d5b0fa807e5e625f123a439c848754ed48af1fba471fa5c1de0cf6a/luxms/pgnats"
---

# 📡 pgnats - PostgreSQL extension for NATS messaging

Provides seamless integration between PostgreSQL and NATS messaging system,
enabling:

- Message publishing to core NATS subjects from SQL
- Subscriptions to NATS subjects that invoke PostgreSQL functions on incoming messages
- JetStream persistent message streams
- Key-Value storage operations from SQL
- Object Store operations (uploading, downloading, deleting files) from SQL
- Works on Postgres Cluster

Supports PostgreSQL 15–18; PostgreSQL 15 is the default build target. PostgreSQL 14 and older are no longer supported.

Subscription and foreign-server configuration management require a database
superuser. Other SQL roles need `USAGE` on the configured foreign server to use
the NATS data functions. See the [security review and deployment notes](https://github.com/luxms/pgnats/blob/HEAD/docs/security/rust-in-peace-review.md)
for callback ownership requirements and upgrade considerations.

## ⚙️ Install

See [INSTALL.md](https://github.com/luxms/pgnats/blob/HEAD/INSTALL.md) for instructions on how to install required system dependencies.
