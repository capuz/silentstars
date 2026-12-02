---
repo: "GripAIcn/Xin-api"
name: "Xin-api"
description: "Xin API is a high-performance gateway for unified LLM API management, full-link tracing, and smart distribution. It seamlessly supports mainstream LLMs such as OpenAI, Anthropic Claude, and DeepSeek, enabling standardized unified API access."
originalDescription: "Xin API 是集大模型 API 统一管理、全链路追踪、智能分发于一体的高性能网关服务。无缝兼容 OpenAI、Anthropic Claude、DeepSeek 等主流大模型，实现标准化统一 API 接入。Xin API is a high‑performance gateway for unified LLM API management, full‑link tracing and smart distribution. Compatible with OpenAI, Claude, DeepSeek and other LLMs, it enables one‑protocol unified access."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/GripAIcn/Xin-api"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [57, 42]
stars: 15
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-05-16T12:16:52Z"
lastCommitAt: "2026-12-02T09:28:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 42
maintainers: ["GripAIcn"]
openGraphImageUrl: "https://opengraph.githubassets.com/4697eb86411e753cc48e06bbfa306c56c801a79c871cce8d51f6e68d0dcf5b0e/GripAIcn/Xin-api"
---

# Xin API 🚀

[English](https://github.com/GripAIcn/Xin-api/blob/HEAD/README.en.md) | Chinese

---

## ✨ Project Overview

Xin API is a high-performance large language model (LLM) gateway service that seamlessly supports mainstream models such as OpenAI, Anthropic Claude, DeepSeek, and Gemini. It provides unified API access, channel routing, billing and settlement, and observability.

### Core Features

- **🎯 Unified API access**: The data plane provides four inbound protocol endpoints at once: `/v1/chat/completions`, `/v1/responses`, `/v1/messages` (Anthropic Messages compatible), and `/v1beta/models/{model}:generateContent`. All of them route to upstream providers in a unified way.
- **🔀 Smart distribution**: Routes by "priority + weighted round-robin among equal priority". On failure it retries automatically and excludes channels that have already failed.
- **🛡️ Circuit breaker protection**: Redis-based distributed passive circuit breaking. After consecutive failures reach a threshold, the channel is isolated automatically and probed for recovery at set intervals.
