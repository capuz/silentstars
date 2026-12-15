---
repo: "vgv/kolbasa"
name: "kolbasa"
description: "A reliable message & job queue for Java & Kotlin, built on PostgreSQL — use the database you already have, no Kafka or RabbitMQ. Transactional sends, deduplication, delays, retries, dead-letter & archive queues, and batching."
readmeQualityOk: true
url: "https://github.com/vgv/kolbasa"
homepage: "https://vgv.github.io/kolbasa/"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [93]
topics: ["kotlin", "message-queue", "messaging", "postgresql", "queue", "database-queue", "java", "job-queue", "postgres", "task-queue"]
stars: 16
forks: 3
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 3
createdAt: "2025-10-28T17:34:05Z"
lastCommitAt: "2026-12-15T09:53:45Z"
lastReleaseAt: "2026-11-28T19:48:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 66
maintainers: ["vgv", "turchenkoalex", "qblake"]
openGraphImageUrl: "https://opengraph.githubassets.com/07fe1cb22859a2ef4b9d745dcc45106de429b8a8ed458950d0a310813fdcd09a/vgv/kolbasa"
---

# kolbasa

**kolbasa** — a reliable message & job queue for Java & Kotlin, built on PostgreSQL. Use the database you already have — no Kafka, no RabbitMQ. Supports transactional sends, deduplication, delays, retries, dead-letter & archive queues, and batching.

## Features
* PostgreSQL as a persistent storage
* Message deduplication
* Message send delay (initial delay before message will be visible to consumers)
* Message visibility timeout (delay before consumed but not deleted message will be visible to another consumers)
* Configurable amount of receive attempts
* Ability to receive messages filtered by one or more meta-fields (like `user_id=42 and event_type=PAGE_VIEW`)
* Ability to receive messages sorted by one or more meta-fields (like `priority desc, registration_date asc`)
* Supports working in "external" transaction context (send/receive messages from a queue will follow "external" transaction commit/rollback)
* Batch send/receive to improve performance
* Different modes to deal with sending failures (fail the whole send, send all until first failure, send as many as possible)
* Dead Letter Queue (DLQ) for messages that exhaust all processing attempts
* Archive queue for…
