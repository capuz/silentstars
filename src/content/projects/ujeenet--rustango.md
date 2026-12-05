---
repo: "ujeenet/rustango"
name: "rustango"
description: "Fullstack Rust Web Framework"
readmeQualityOk: true
url: "https://github.com/ujeenet/rustango"
homepage: "https://rustango.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["admin", "axum", "cms", "migrations", "multi-tenant", "orm", "rest-api", "rust", "web-framework"]
stars: 22
forks: 3
openIssues: 8
closedIssues: 12
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-04-27T23:05:20Z"
lastCommitAt: "2026-12-05T19:41:36Z"
lastReleaseAt: "2026-09-04T03:29:05Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 46
maintainers: ["apastukhanov", "ujeenet"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1222995239/bb696274-3f35-4403-b006-c06c0cf4b6ee"
discussionCount: 12
---

# Rustango

**A batteries-included web framework for Rust: declare a model once, and get an ORM, auto-migrations, an auto-admin, multi-tenancy, and a REST API out of it.**

**Runs on [axum](https://github.com/tokio-rs/axum) and [tokio](https://tokio.rs).** Handlers are plain axum handlers and everything Rustango adds is a `tower` layer or an `axum::Router`, so any axum extractor, middleware or crate from that ecosystem drops straight in.

One `#[derive(Model)]` is the whole contract — from it Rustango emits typed queries, migration diffs, admin screens, serializers, and CRUD endpoints. A tri-dialect ORM, first-class auth, and every standard middleware ship in the box: all opt-out via cargo features, and all working on **Postgres, MySQL, and SQLite** from the same source.
