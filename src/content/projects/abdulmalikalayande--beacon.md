---
repo: "AbdulmalikAlayande/beacon"
name: "beacon"
description: "A reliable, transactionally-safe multi-channel notification library for Spring Boot. Features push, SMS, and email notifications with idempotency, automatic retries, provider fallback, and zero required infrastructure. Just add the starter and send."
readmeQualityOk: true
url: "https://github.com/AbdulmalikAlayande/beacon"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["email", "fault-tolerance", "idempotency", "java", "message-queue", "notifications", "push-notifications", "sms", "spring-boot", "spring-boot-starter"]
stars: 10
forks: 7
openIssues: 7
closedIssues: 6
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-31T06:41:25Z"
lastCommitAt: "2026-12-20T09:40:32Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 87
undervaluedScore: 55
maintainers: ["AbdulmalikAlayande", "PG300604", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/c4c0bce767b5ffc447d0762dbd3c371fae8779e90e7cfd3a4ac32ab2d1fccd3d/AbdulmalikAlayande/beacon"
---

# Beacon

**A reliable, transactionally-safe multi-channel notification library for Spring Boot.**

Push, SMS, and email — with idempotency, automatic retries, provider fallback, and zero required infrastructure. Add the starter, implement one interface, and send.

> **Status:** Beacon is in active development. **You cannot use it in an application yet.** Accepting a request, deduplication, writing to the database queue and the template engine are built and tested. The queue poller, the provider adapters, webhooks and the starter that wires everything together are not, so nothing is delivered. Parts marked **Planned** below describe the design, not working code. [`docs/ROADMAP.md`](https://github.com/AbdulmalikAlayande/beacon/blob/HEAD/docs/ROADMAP.md) has the exact status. The API contracts in `beacon-api` may still change until the first release.

---

## The problem Beacon solves

Every non-trivial application eventually needs to send notifications. Most teams bolt together a quick solution — call Twilio in a service method, fire an email after saving to the database — and it works until it doesn't.

The problems that show up in production:
