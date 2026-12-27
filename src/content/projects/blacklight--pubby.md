---
repo: "blacklight/pubby"
name: "pubby"
description: "#ActivityPub federation library for #Python web apps"
readmeQualityOk: true
url: "https://github.com/blacklight/pubby"
homepage: "https://git.fabiomanganiello.com/pubby"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [59, 40]
topics: ["activitypub", "fastapi", "flask", "python", "tornado", "rust"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-03-06T20:13:57Z"
lastCommitAt: "2026-12-27T15:29:05Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 88
undervaluedScore: 59
maintainers: ["blacklight", "Copilot"]
openGraphImageUrl: "https://opengraph.githubassets.com/9614d63e3917dabaab824c31ea78aa439145d0182b1c6e719367de096477e3cd/blacklight/pubby"
---

- [What is ActivityPub?](#what-is-activitypub)
- [What is Pubby?](#what-is-pubby)
- [Installation](#installation)
  - [Rust SDK](#rust-sdk)
- [Quick Start](#quick-start)
  - [Flask](#flask)
  - [FastAPI](#fastapi)
  - [Tornado](#tornado)
  - [Registered Routes](#registered-routes)
  - [Mastodon-compatible API](#mastodon-compatible-api)
    - [Mastodon API Routes](#mastodon-api-routes)
    - [`bind_mastodon_api` Parameters](#bind_mastodon_api-parameters)
    - [Status & Account IDs](#status--account-ids)
- [Publishing Content](#publishing-content)
  - [Custom Delivery](#custom-delivery)
- [Rendering Plain-Text Content](#rendering-plain-text-content)
- [Key Management](#key-management)
- [Custom Storage](#custom-storage)
  - [Async Database URLs](#async-database-urls)
    - [PostgreSQL enum upgrades](#postgresql-enum-upgrades)
  - [File-based Storage](#file-based-storage)
  - [Multi-actor Support](#multi-actor-support)
    - [Upgrading from single-actor deployments](#upgrading-from-single-actor-deployments)
    - [Followable objects (thread subscriptions)](#followable-objects-thread-subscriptions)
    - [Follow approval policies](#follow-approval-policies)
-…
