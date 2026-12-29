---
repo: "FreeOps-Tools/LogIQ"
name: "LogIQ"
description: "LogIQ is an open-source web analysing tool."
readmeQualityOk: true
url: "https://github.com/FreeOps-Tools/LogIQ"
homepage: "https://logiq.netlify.app"
language: "JavaScript"
languages: ["JavaScript", "CSS"]
languagePcts: [62, 36]
topics: ["downtime-notifer", "logging", "nodejs", "reactjs", "uptime-monitor", "open-source", "opensource", "performance", "hacktoberfest", "insights"]
stars: 11
forks: 9
openIssues: 8
closedIssues: 11
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2023-03-10T14:43:38Z"
lastCommitAt: "2026-12-29T23:03:59Z"
lastReleaseAt: "2023-10-17T16:24:31Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 92
undervaluedScore: 53
maintainers: ["rufilboss"]
openGraphImageUrl: "https://opengraph.githubassets.com/43d1e16c10d72014e7f34cbe7173c377436152f1594ba6b1cf34af60c00756f1/FreeOps-Tools/LogIQ"
discussionCount: 1
---

# ⏲ LogIQ [](https://app.netlify.com/sites/logiq/deploys)

LogIQ is an early OpenTelemetry-based GenAI trace explorer. It accepts OTLP/HTTP JSON traces, groups spans into traces, and displays model/provider, latency, errors, and token attributes when they are present.

## Run the frontend

```sh
npm install
npm run dev
```

By default, the UI expects the API at `http://localhost:5000`. Set `VITE_TRACE_API_URL` to use another API base URL.

## Run the API

See the separate [API repository](https://github.com/FreeOps-Tools/api) for setup, ingestion format, endpoints, and current limitations. Send OTLP/HTTP JSON exports to `POST /v1/traces`.

The current API stores up to 10,000 spans in memory only. It has no authentication or tenant isolation and is not safe to expose publicly. Do not send sensitive telemetry to this prototype.

## Project status

This project is being repositioned from one-shot website checks to AI application observability. The legacy website check is still available in the API, but the frontend now focuses on GenAI traces. Durable storage, authentication, deployment comparisons, and evaluation workflows are not implemented yet.
