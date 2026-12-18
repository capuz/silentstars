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
stars: 19
forks: 32
openIssues: 28
closedIssues: 27
watchers: 0
contributors: 22
recentReleases: 2
createdAt: "2026-11-15T22:15:13Z"
lastCommitAt: "2026-12-18T15:05:59Z"
lastReleaseAt: "2026-12-16T14:11:58Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 86
undervaluedScore: 59
maintainers: ["dmitriy-iliyov", "diegorojasfaundez139", "mahdi-taghi"]
openGraphImageUrl: "https://opengraph.githubassets.com/f260e5fd60d242c104c7d81204b15bac94f25aefd7c31a7c8d1b5d1333ca9646/dmitriy-iliyov/spring-idempotency"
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
