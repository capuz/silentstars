---
repo: "ChukarAI/Vibe_Router"
name: "Vibe_Router"
description: "Single-binary Rust LLM routing gateway & dashboard: OpenAI + Anthropic (Claude Code) compatibility, health-aware failover, multi-key rotation, prompt/stream cache, Vibe Local discovery, remote catalog sync, TUI + MCP."
readmeQualityOk: true
url: "https://github.com/ChukarAI/Vibe_Router"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["anthropic", "cloudflare-worker", "failover", "gateway", "llm-router", "mcp-server", "openai-compatible", "reverse-proxy", "rust", "vibe-coding"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-09-27T04:41:56Z"
lastCommitAt: "2026-12-19T16:48:25Z"
lastReleaseAt: "2026-10-26T22:18:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 48
maintainers: ["WYSTAF"]
openGraphImageUrl: "https://opengraph.githubassets.com/91597512413f137b6f5a8c98f7da659b6000932a33d752e5d85ac3c0c3ed8291/ChukarAI/Vibe_Router"
---

# Vibe Router

A single-binary, lightweight Rust LLM routing gateway (pre-1.0, v0.1.0) and dashboard with health-aware failover, rate-limit management, multi-key rotation, Claude Code compatibility, and portable zero-wear execution.

Vibe Router provides unified OpenAI (`/v1/chat/completions`), Anthropic (`/v1/messages`), and OpenAI Responses (`/v1/responses`) client compatibility, speaks native Gemini and Ollama upstream formats beside OpenAI/Anthropic ones, serves stated-capability-gated side endpoints (embeddings, rerank, moderations, speech, transcriptions, images), and routes requests across any combination of local and cloud providers with data-driven fallback chains (combos), automatic retries, exponential backoff, micro-dollar cost tracking, and an embedded Web UI.

**Repository:** [github.com/ChukarAI/Vibe_Router](https://github.com/ChukarAI/Vibe_Router) · **License:** Apache-2.0

---
