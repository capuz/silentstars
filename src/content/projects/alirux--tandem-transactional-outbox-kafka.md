---
repo: "alirux/tandem-transactional-outbox-kafka"
name: "tandem-transactional-outbox-kafka"
description: "Transactional Outbox Pattern for Java: reliable, ordered event delivery from PostgreSQL to Kafka, with Spring Boot autoconfiguration. No CDC, no Kafka Connect."
readmeQualityOk: true
url: "https://github.com/alirux/tandem-transactional-outbox-kafka"
homepage: "https://tandem.codingful.com/"
language: "Java"
languages: ["Java"]
languagePcts: [89]
topics: ["apache-kafka", "at-least-once", "cloudevents", "distributed-systems", "event-driven", "event-driven-architecture", "java", "kafka", "message-ordering", "microservices"]
stars: 23
forks: 18
openIssues: 8
closedIssues: 22
watchers: 0
contributors: 13
recentReleases: 0
createdAt: "2026-07-01T06:29:08Z"
lastCommitAt: "2026-12-20T14:54:13Z"
lastReleaseAt: "2026-08-21T20:22:45Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 94
undervaluedScore: 53
maintainers: ["alirux", "ohbus", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1285786625/74f6d50b-a6fc-4c72-bb68-d37de1747498"
---

# Tandem

**Reliable, strictly-ordered event delivery from your database to Apache Kafka — no CDC, no Kafka Connect, no two-phase commit.**

**[tandem.codingful.com](https://tandem.codingful.com)**

> **This branch is the next release, 1.1.** What is marked **Since 1.1** is not on Maven Central yet.
> For the current release, 1.0, see the
> [`1.0.x` branch](https://github.com/alirux/tandem-transactional-outbox-kafka/tree/1.0.x) and
> [its guide](https://tandem-codingful.readthedocs.io/1.0.x/).

## What is Tandem?

Tandem is a Java library that implements the **Transactional Outbox Pattern**. You insert an
event into an `outbox` table **inside the same transaction** that mutates your domain — so the
write is atomic by your database's ACID guarantees, with no dual-write and no distributed
transaction. A separate **relay** then polls the outbox and publishes to Kafka, at-least-once,
preserving per-aggregate ordering.

*A live, interactive version of this same flow — pause, step back/forward through each stage — is
available at [tandem.codingful.com/how-it-works](https://tandem.codingful.com/how-it-works/).*
