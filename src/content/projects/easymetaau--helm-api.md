---
repo: "EasyMetaAu/helm-api"
name: "helm-api"
description: "Self-hosted LLM gateway — route OpenAI/Anthropic/Gemini traffic by config, not code. Fallback, protocol translation, telemetry."
readmeQualityOk: true
url: "https://github.com/EasyMetaAu/helm-api"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["ai-gateway", "anthropic", "api-gateway", "claude", "gemini", "gpt", "hono", "llm", "llm-gateway", "llm-memory"]
stars: 33
forks: 10
openIssues: 0
closedIssues: 24
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-05-29T12:32:18Z"
lastCommitAt: "2026-12-21T19:37:46Z"
lastReleaseAt: "2026-06-06T13:42:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 46
maintainers: ["mylukin"]
openGraphImageUrl: "https://opengraph.githubassets.com/61f8314d5fa82073a64397220cf973ea4878eceec9bff7265d237c29bed0449e/EasyMetaAu/helm-api"
---

# Helm API

**English** · [Chinese](https://github.com/EasyMetaAu/helm-api/blob/HEAD/README.zh-CN.md)

### One control plane for LLM traffic: text, images, subscriptions, fallback, and memory.

Open-source · self-hosted · MIT

LLM apps tend to accumulate routing code in all the wrong places: fallback lists inside clients, one-off patches for provider quirks, hard-coded model names, ad hoc cost controls, and no clean way to answer "why did this request go there?"

Helm API puts that work in one place: an open-source, self-hosted **LLM routing gateway** — *nginx for the LLM world*. Your app sends normal OpenAI, Anthropic, Gemini, or image-generation requests. Helm classifies the request, picks a lane, chooses a provider account, falls back when an upstream breaks, translates protocols when needed, and records the whole decision trail. Clients usually change only `base_url` and the API key.

> **Manage traffic as configuration, not as code.**
