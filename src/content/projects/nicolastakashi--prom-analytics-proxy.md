---
repo: "nicolastakashi/prom-analytics-proxy"
name: "prom-analytics-proxy"
description: "prom-analytics-proxy is a lightweight proxy that captures detailed analytics on PromQL queries, providing valuable insights into query usage and performance."
readmeQualityOk: true
url: "https://github.com/nicolastakashi/prom-analytics-proxy"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [75, 24]
topics: ["analytics", "prometheus", "promql", "proxy"]
stars: 158
forks: 22
openIssues: 29
closedIssues: 58
watchers: 1
contributors: 13
recentReleases: 0
createdAt: "2024-06-22T17:31:25Z"
lastCommitAt: "2026-11-30T14:12:26Z"
lastReleaseAt: "2026-05-18T20:26:47Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 91
undervaluedScore: 41
maintainers: ["miguelbernadi", "renovate[bot]", "nicolastakashi"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ee9a4bad80c34711b53bbabe51c2d7aa734bc08a95c5abed936fc6eff6c408b/nicolastakashi/prom-analytics-proxy"
---

# prom-analytics-proxy

> **⚠️ IMPORTANT: Configuration Required**
>
> `prom-analytics-proxy` is a **man-in-the-middle proxy** that sits between your query clients (Grafana, Perses, etc.) and your metrics backend (Prometheus, Thanos, Cortex).
>
> **You MUST reconfigure your query clients to point at the proxy** (default port `:9091`) instead of directly to your metrics backend. Without this reconfiguration, the proxy will not capture any query traffic and you will see no analytics data.

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Quick Start](#quick-start)
- [Features](#features)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Troubleshooting](#troubleshooting)
- [API Reference](#api-reference)

## Overview

`prom-analytics-proxy` is a powerful observability tool that acts as a transparent proxy between your Prometheus server and its clients. It provides deep insights into your PromQL query patterns, helping you optimize performance and resource usage while maintaining complete visibility into your monitoring stack.
