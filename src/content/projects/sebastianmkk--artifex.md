---
repo: "sebastianmkk/ARTIFEX"
name: "ARTIFEX"
description: "LLM multi-agent autonomous penetration-testing system (Go backend + Next.js frontend)"
readmeQualityOk: true
url: "https://github.com/sebastianmkk/ARTIFEX"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [63, 31]
stars: 87
forks: 115
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 11
recentReleases: 5
createdAt: "2026-10-09T09:34:38Z"
lastCommitAt: "2026-12-15T15:06:53Z"
lastReleaseAt: "2026-12-11T10:19:09Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 90
undervaluedScore: 43
maintainers: ["sebastianmkk", "sebcsebc"]
openGraphImageUrl: "https://opengraph.githubassets.com/72953c8ebf2fff8c82d2d5c41be3e6613b051ce1e8b3bc86a14467b26bf806ff/sebastianmkk/ARTIFEX"
---

An LLM multi-agent autonomous penetration-testing system (Go backend + Next.js frontend)

[English](https://github.com/sebastianmkk/ARTIFEX/blob/HEAD/README.md) | [繁體中文](https://github.com/sebastianmkk/ARTIFEX/blob/HEAD/README_zh.md)

---

> **Authorization.** This is a security-testing tool. Use it only against systems you own or are
> explicitly authorized to test. The upstream usage restrictions still apply — read them below.

---

## Local LLM — first-class support

ARTIFEX is built to run entirely on your own hardware. Any OpenAI- or Anthropic-compatible
endpoint works through a model profile, including **local servers such as Ollama, vLLM and
tensorfold**: point the profile at `http://127.0.0.1:11434/v1` (Ollama), `http://127.0.0.1:8000/v1`
(vLLM) or `http://127.0.0.1:8888/v1` (tensorfold), or set `ARTIFEX_LLM_BASE_URL`, and keep the model
and the scan data on the same machine — no provider account, no API key, no data leaving the host.

Local profiles get the same planner/worker loop, per-profile request-concurrency caps, slot leases
and `max_timeout_seconds` as remote ones, so a single GPU box can run the whole system offline.

---
