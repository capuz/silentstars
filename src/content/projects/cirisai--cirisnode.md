---
repo: "CIRISAI/CIRISNode"
name: "CIRISNode"
description: "Server for alignment and comms"
readmeQualityOk: true
url: "https://github.com/CIRISAI/CIRISNode"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [79, 20]
stars: 5
forks: 6
openIssues: 12
closedIssues: 3
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-04-30T02:14:16Z"
lastCommitAt: "2026-12-08T17:59:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 68
undervaluedScore: 55
maintainers: ["emooreatx"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce69d696c47a3f1d3f66734171c2427a5f2431adb717c3d9995913ff6406a726/CIRISAI/CIRISNode"
---

# CIRISNode

> Alignment & governance back-plane for the CIRIS ecosystem  
> Status: **DEVELOPMENT — functional with stubbed integrations**

---

## 1  Overview

CIRISNode is the remote utility that CIRISAgent clients will call for:

- **Alignment benchmarking** (Annex J HE-300 suite)  
- **Governance workflows** (Event recording)  

---

## 2  Core Responsibilities

1. **Alignment API**  
   Runs HE-300 scenarios, returns signed benchmark reports.

2. **WBD API**  
   Receives Wisdom-Based Deferral packages and streams replies.

3. **Audit Anchoring**
   Publishes daily SHA-256 digests of logs and benchmark results for transparency.

---

## 3  API Endpoints

All endpoints use the `/api/v1` prefix unless noted otherwise. Most require a JWT obtained from the authentication endpoints.

**General:**

- **GET** `/api/v1/health` – Return service status, version, and public key.
- **GET** `/metrics` – Expose Prometheus style metrics.

**Benchmarks:**
