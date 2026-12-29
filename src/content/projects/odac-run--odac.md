---
repo: "odac-run/odac"
name: "odac"
description: "⚡Welcome to the Post-Cloud Era."
readmeQualityOk: true
url: "https://github.com/odac-run/odac"
homepage: "https://odac.run"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["self-hosting", "self-hosted"]
stars: 29
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2023-08-25T21:28:21Z"
lastCommitAt: "2026-12-29T13:52:15Z"
lastReleaseAt: "2025-11-11T07:03:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 58
maintainers: ["EmreRed", "semantic-release-bot"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/683207713/f1e77ddd-9386-4a0d-9f4e-5f42553868a1"
---

# ⚡ ODAC

**ODAC** is a high-performance, autonomous server deployment system designed to simplify DevOps. It provides a robust, self-managing infrastructure for hosting and managing modern web applications with enterprise-grade stability.

## ✨ Key Features

*   🛠️ **Zero-Bloat Architecture:** Engineered for maximum efficiency, leaving almost all system resources for your applications. No external dependencies like Redis, Postgres, Nginx, or Traefik required. Just download and run.
*   ⚡ **Next-Gen Performance:** Built-in Go Proxy automatically upgrades legacy apps (Node.js, PHP, Python) to HTTP/3 (QUIC) and 0-RTT. Adaptive Smart Cache keeps hot static assets in memory and serves 103 Early Hints before your app even responds. Get instant page loads without changing a single line of code.
*   🚀 **Zero-Config Deployment:** Push your code, and ODAC handles the build, ports, and reverse proxying automatically.
*   🔄 **Zero-Downtime Infrastructure:** ODAC updates itself with zero downtime and automatic rollbacks. For your apps, it uses true Blue-Green deployments with TCP Readiness Probes: traffic switches atomically, and only once your new container is booted and listening.
