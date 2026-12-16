---
repo: "blissfulrays/pushq"
name: "pushq"
description: "Open-source HTTP task queue for background jobs and webhooks: rate limiting, exponential backoff retries, delayed jobs and dead letter queues. Self-host one binary (SQLite or Postgres) or use the hosted API. SDKs for TypeScript, Python, Go, Java and .NET."
readmeQualityOk: true
url: "https://github.com/blissfulrays/pushq"
homepage: "https://pushqueue.dev"
language: "Go"
languages: ["Go"]
languagePcts: [60]
topics: ["background-jobs", "cloud-tasks", "dead-letter-queue", "delayed-jobs", "exponential-backoff", "golang", "http", "job-queue", "message-queue", "postgresql"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-08-03T05:53:35Z"
lastCommitAt: "2026-12-16T16:46:17Z"
lastReleaseAt: "2026-12-05T18:04:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 52
maintainers: ["spidi123q"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1321290886/2a4a5186-9257-4c4f-bb5b-c2259253629a"
---

Enqueue a task and pushq delivers it to your endpoint, with rate limits, retries, scheduling and signed delivery.<br>
  Use the hosted API, or run it yourself as one binary.

---

pushq turns "do this later" into an HTTP request that actually happens. You create a **queue** that points at your app and add **tasks** to it; pushq calls your endpoint for each task at the rate you allow, retries failures with backoff, and keeps the full history of every attempt. It follows Google Cloud Tasks' semantics, so it's also a drop-in way off GCP.

## Quickstart

Get an API key from the [console](https://console.pushqueue.dev/), then:

```bash
npm install pushq
```
