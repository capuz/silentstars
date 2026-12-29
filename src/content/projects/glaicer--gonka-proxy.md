---
repo: "Glaicer/gonka-proxy"
name: "gonka-proxy"
description: "A lightweight OpenAI-compatible proxy that fails over across a priority pool of LLM providers — no more 429s or 502s. One endpoint, automatic fallback, and model-name mapping, in under 10 MB of RAM."
readmeQualityOk: true
url: "https://github.com/Glaicer/gonka-proxy"
language: "Go"
languages: ["Go"]
languagePcts: [95]
stars: 8
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-20T05:15:38Z"
lastCommitAt: "2026-12-29T13:52:21Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 71
undervaluedScore: 30
maintainers: ["Glaicer", "bugakov"]
openGraphImageUrl: "https://opengraph.githubassets.com/21a364d5019d92924b5a15a4f0d4cf56640426fa0475bd2cdada0e64b0fb6550/Glaicer/gonka-proxy"
---

# Gonka Proxy

**No more 429s. No more 502s.** Gonka Proxy sits in front of your LLM providers and gives you one stable, OpenAI-compatible endpoint to point your app at. If one provider is rate-limited or down, it silently hands the request to the next one — your app never sees the error.

Tiny and cheap: it runs in under **10 MB of RAM** even under load, so you can run it next to anything.

## What it does

- Exposes **one local OpenAI-compatible endpoint** (`/v1/chat/completions`) — your app keeps talking to one URL, no matter what's happening upstream.
- Maintains a **priority-ordered pool of providers** (e.g. primary, then backups).
- On a **401, 402, 429, 404 (optionally) or 5xx** (or a 403 reporting a disabled API key, or a timeout/network error), it **fails over** to the next available provider in order.
- A failed provider goes into a short **cooldown**, then comes back automatically. If every provider is down, it waits and retries until one responds or you cancel.
- Maps your **virtual model name** to each provider's real model, so clients don't need to know or care which upstream you're using.
