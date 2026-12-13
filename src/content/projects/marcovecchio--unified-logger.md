---
repo: "Marcovecchio/unified_logger"
name: "unified_logger"
description: "Structured JSON logging for Ruby Rack and Rails applications"
readmeQualityOk: true
url: "https://github.com/Marcovecchio/unified_logger"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
stars: 7
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-03-22T13:38:30Z"
lastCommitAt: "2026-12-13T18:16:12Z"
lastReleaseAt: "2026-12-13T18:16:56Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 34
maintainers: ["Marcovecchio"]
openGraphImageUrl: "https://opengraph.githubassets.com/34531112490bbf294af229f7aa910e1602bdda96f207abd04f730cf6a1e16c58/Marcovecchio/unified_logger"
---

# UnifiedLogger

Structured JSON logging for Ruby Rack and Rails applications. One log line per request. One log line per job. All the context, none of the noise.

---

## The Problem

Rails default logging is noisy and unstructured:

- A single HTTP request produces **multiple log lines** spread across the output — started, parameters, rendered, completed — making it painful to correlate in log aggregators like Datadog, Elasticsearch, or CloudWatch.
- **Background job logging is bare-bones** — no structured metadata about class name, queue, arguments, retry count, duration, or failure status. You're left with Rails' generic "Performed job" line and nothing useful to search or alert on.
- In-app `Rails.logger` calls (e.g., `Rails.logger.info("Payment processed")`) are **written as standalone lines** that float away from the request or job that triggered them.
- **Sensitive data** (passwords, tokens, cookies) can leak into logs unless you manually configure filtering everywhere.
- Multi-threaded servers like Puma **interleave log lines** from concurrent requests, making debugging nearly impossible.
