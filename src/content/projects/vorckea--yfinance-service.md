---
repo: "Vorckea/yfinance-service"
name: "yfinance-service"
description: "A lightweight FastAPI microservice proxy for Yahoo Finance data via yfinance, enabling seamless access for any language or platform."
readmeQualityOk: true
url: "https://github.com/Vorckea/yfinance-service"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["api", "docker", "fastapi", "finance", "microservice", "proxy", "python", "rest-api", "market-data", "stocks"]
stars: 32
forks: 15
openIssues: 2
closedIssues: 37
watchers: 1
contributors: 15
recentReleases: 0
createdAt: "2025-08-02T17:54:58Z"
lastCommitAt: "2026-12-22T12:58:08Z"
lastReleaseAt: "2025-11-05T20:38:54Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 95
undervaluedScore: 58
maintainers: ["dependabot[bot]", "Vorckea", "Jarvis2001"]
openGraphImageUrl: "https://opengraph.githubassets.com/de0b6300a29b5f8e3d4c517c766432209f1ae109c5f1c1b7faf8b46cbd4bb459/Vorckea/yfinance-service"
discussionCount: 2
---

# YFinance Service — Stock Market API | yfinance REST API | Yahoo Finance Docker Container

> *A lightweight* ***FastAPI*** microservice that wraps [yfinance](https://github.com/ranaroussi/yfinance), exposing **RESTful finance API** endpoints and a ready-to-run **yfinance Docker container** for production deployments. Ideal for **non-Python projects**, **microservice architectures**, and **monitorable deployments**.

## Why Use This?
- **Language-agnostic HTTP API**: Expose Yahoo Finance data to any platform without embedding Python.
- **Containerized deployment**: Ready Docker image and compose stack for Prometheus + Grafana.
- **Extendable FastAPI app**: Easy to add routes, middleware, or auth.
- **Caching & instrumentation**: Includes a TTL in-memory cache with async locks and Prometheus metrics.
- **Robust yfinance wrapper**: Calls are wrapped with timeouts, `lru_cache` ticker caching, and async-to-thread execution to reduce upstream variability.
- **Observability**: `/metrics` endpoint and sample Grafana dashboards for latency, cache, and error monitoring.
