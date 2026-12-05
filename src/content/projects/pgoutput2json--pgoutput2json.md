---
repo: "PgOutput2Json/PgOutput2Json"
name: "PgOutput2Json"
description: "PgOutput2Json is a lightweight .NET library that uses PostgreSQL logical replication to stream row-level changes as JSON messages to RabbitMQ, Kafka, Redis, or your own .NET Core application."
readmeQualityOk: true
url: "https://github.com/PgOutput2Json/PgOutput2Json"
homepage: "https://pg2json.com/"
language: "C#"
languages: ["C#"]
languagePcts: [96]
topics: ["postgresql", "rabbitmq", "dotnet-core", "dotnet", "kafka", "redis", "clickhouse", "mongodb", "sqlite", "webhooks"]
stars: 33
forks: 3
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2021-12-05T21:00:30Z"
lastCommitAt: "2026-12-05T19:38:16Z"
lastReleaseAt: "2025-05-05T22:25:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 99
undervaluedScore: 62
maintainers: ["enadzan", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/435277780/ff9b1797-f334-4827-b4c9-698158917bca"
---

# PgOutput2Json

**PgOutput2Json** is a .NET library that uses **PostgreSQL logical replication** to stream **JSON-encoded change events** from your database to a .NET application or a message broker like **RabbitMQ**, **Kafka**, or **Redis**.

📖 **Documentation:** [pg2json.com](https://pg2json.com/)

## 🚀 Use Cases

Use `PgOutput2Json` when you need to react to DB changes in near real-time:

- 🔄 Background tasks triggered by inserts/updates
- ⚡ Low-latency application cache updates
- 📝 Asynchronous logging (to file or another DB)
- 📊 Real-time data aggregation
- 🛠️ Lightweight ETL for DWH solutions

All with **minimal latency** — events are dispatched shortly after a transaction is committed, though large transactions may introduce additional delay due to processing and transmission overhead.
