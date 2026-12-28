---
repo: "aoreshkov/kmp-ledger"
name: "kmp-ledger"
description: "Kotlin Multiplatform (Android + iOS + Desktop) reference app demonstrating clean architecture, convention plugins, Room 3, Navigation 3, and Koin annotation DI with Compose Multiplatform."
readmeQualityOk: true
url: "https://github.com/aoreshkov/kmp-ledger"
homepage: "https://plugins.jetbrains.com/plugin/31786-kmp-project-wizard"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [99]
topics: ["android", "clean-architecture", "compose-multiplatform", "koin", "kotlin", "kotlin-multiplatform", "navigation3", "room-persistence-library", "desktop", "ios"]
stars: 18
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-10T16:20:49Z"
lastCommitAt: "2026-12-28T13:33:09Z"
lastReleaseAt: "2026-07-24T05:09:29Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 88
undervaluedScore: 46
maintainers: ["aoreshkov", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1234777152/a46dd5c3-2c7f-491d-a918-9cfe516c78f1"
fundingLinks: ["GITHUB:https://github.com/aoreshkov"]
discussionCount: 0
---

# Ledger

**Supported Platforms:**

---

**Ledger** is a Kotlin Multiplatform reference project for Android, iOS, and Desktop. Its primary goal is to demonstrate production-grade architecture and design patterns using the latest Jetpack and Compose Multiplatform libraries — including a few that are still pre-release. It is intentionally simple in domain (basic financial postings) so that the architecture, not the business logic, is the focus.

> **Important:** This is a **showcase project — use it as a template and a reference for new projects, not as an app to keep data in.** It ships no database migrations: the database is built with Room's destructive fallback, so a release that bumps the schema version drops and recreates every table on first launch. Treat anything you enter here as disposable.
