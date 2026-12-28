---
repo: "kigsmtua/milau"
name: "milau"
description: "A  distributed java task queue backed by redis"
readmeQualityOk: true
url: "https://github.com/kigsmtua/milau"
language: "Java"
languages: ["Java"]
languagePcts: [91]
topics: ["java", "redis", "channels", "fibers", "actors", "job-queue", "distributed", "queue"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2018-07-24T08:36:36Z"
lastCommitAt: "2026-12-28T13:34:48Z"
lastReleaseAt: "2021-02-08T14:49:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 89
undervaluedScore: 44
maintainers: ["kigsmtua"]
openGraphImageUrl: "https://opengraph.githubassets.com/0a5ba676655cfc87d37c469609f9cb521823eead088f27ddace1f9659b5f7cff/kigsmtua/milau"
---

# Milau

Milau is a distributed background job library for the JVM. Your application creates jobs, Milau keeps them in PostgreSQL, Redis or memory, and background job servers inside your own processes run them on virtual threads. It is named after the Millau viaduct in France, because architecture fascinates me.

- **Run work now, later or on a schedule**, with cron expressions or fixed intervals in any time zone.
- **Write a job as one method call**, `jobs.enqueue(() -> mailer.sendWelcome(userId))`, or as a typed request with a handler.
- **Survive failures.** Failed jobs are retried with exponential back-off, and jobs of a crashed server are picked up by another.
- **See what is happening** in a web dashboard with live counts, job logs and progress.
- **Drop it into Spring Boot** with a starter for Spring Boot 4 and 3.5.

## Requirements

- Java 25 or later
- For durable storage, PostgreSQL 16 or later, or Redis 7 or later

## Installation

> **Not yet published.** Milau 1.0 is not on Maven Central yet.
