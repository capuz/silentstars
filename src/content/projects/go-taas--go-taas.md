---
repo: "go-taas/go-taas"
name: "go-taas"
description: "Open-source Token as a Service (TaaS) platform on Kubernetes — deploy LLMs, price by model × GPU, and meter/bill usage via an OpenAI-compatible API."
readmeQualityOk: true
url: "https://github.com/go-taas/go-taas"
homepage: "https://go-taas.com"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [64, 23]
topics: ["ai", "ai-infra", "taas"]
stars: 108
forks: 3
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-08-30T13:56:36Z"
lastCommitAt: "2026-12-01T11:54:59Z"
lastReleaseAt: "2026-09-24T18:24:00Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 34
maintainers: ["sanmuny", "semantic-release-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/b1aa7a7b818ada54f83af5a19114744c319c43d7440ddf4895306c549c6b10a8/go-taas/go-taas"
discussionCount: 2
---

# Go TaaS

**Token as a Service — an open-source LLM inference and metering/billing platform for AI agents and applications, built on Kubernetes**

**Go TaaS** is an open-source platform for serving and billing large language models on Kubernetes. Administrators deploy open-source models (Qwen, DeepSeek, LLaMA, etc.) on a range of heterogeneous accelerators and price them per model and card type. Agents and SDKs consume the models through an OpenAI-compatible API, with per-API-Key isolation, token metering, and settlement.

> **Status**: Enterprise-ready (under construction: the WeChat SSO provider is not implemented yet) and production-proven. All 52 backlog feature points (rows 1–53; model fine-tuning, row 39, was descoped by the product owner) are implemented across both consoles, with unit + FVT suites and 52 Nightwatch end-to-end suites green on the Docker Compose stack. See the [roadmap](#roadmap) for what shipped in each phase.

**English | [简体中文](https://github.com/go-taas/go-taas/blob/HEAD/README.zh-cn.md)**
