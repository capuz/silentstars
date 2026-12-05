---
repo: "dmitriy-iliyov/spring-idempotency"
name: "spring-idempotency"
description: "Spring Boot Idempotency with the Idempotency-Key header on PostgreSQL and Redis: exact response replay, request fingerprint validation, concurrent retry handling, problem details errors. A demo application showcasing the integration and usage of idempify - Spring Boot Idempotency Starter."
readmeQualityOk: true
url: "https://github.com/dmitriy-iliyov/spring-idempotency"
homepage: "https://github.com/dmitriy-iliyov/idempify"
language: "Java"
languages: ["Java"]
languagePcts: [99]
topics: ["deduplication", "distributed-systems", "duplicate-detection", "hacktoberfest", "idempotency", "idempotency-key", "idempotent", "idempotent-api", "idempotent-requests", "java"]
stars: 17
forks: 23
openIssues: 11
closedIssues: 15
watchers: 0
contributors: 15
recentReleases: 1
createdAt: "2026-11-15T22:15:13Z"
lastCommitAt: "2026-12-05T19:42:45Z"
lastReleaseAt: "2026-11-22T05:53:20Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 87
undervaluedScore: 59
maintainers: ["dmitriy-iliyov", "munna710", "saurav8292"]
openGraphImageUrl: "https://opengraph.githubassets.com/ccf751f2b1cab6961705198d0bdaa68e89fa129d4e3c846c381c0a2dfc4a844f/dmitriy-iliyov/spring-idempotency"
discussionCount: 0
---

# 🔑 Idempotency Key Pattern

### Spring Boot idempotency with the Idempotency-Key header: every ride charged once, however often the client retries

A rider taps "Book" on a train with a weak signal. The request reaches the server, the ride is booked and the
card is charged, but the answer is lost in a tunnel. The app does what any app does without an answer: it sends
the request again. Without protection the second request books a second ride and charges the card a second time,
and the rider pays twice for one trip.

This repository is a ride-booking service that charges through Stripe and cannot be made to charge twice. Every
booking carries an **Idempotency-Key**: the first request under a key books and charges, and every repeat under
the same key gets the first answer back, status and body as they were, without booking or charging again. A
repeat with a different body under the same key is refused, and a repeat that arrives while the first request is
still running is told so instead of running beside it.
