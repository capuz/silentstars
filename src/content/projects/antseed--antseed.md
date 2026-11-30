---
repo: "Antseed/antseed"
name: "antseed"
description: "Antseed is the open intelligence network."
readmeQualityOk: true
url: "https://github.com/Antseed/antseed"
homepage: "https://antseed.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [84]
topics: ["inference", "llm", "p2p", "privacy", "decentralized", "dht"]
stars: 175
forks: 72
openIssues: 45
closedIssues: 287
watchers: 0
contributors: 43
recentReleases: 0
createdAt: "2026-02-24T09:01:29Z"
lastCommitAt: "2026-11-30T15:17:38Z"
lastReleaseAt: "2026-03-17T21:59:08Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 97
undervaluedScore: 39
maintainers: ["kotevcode", "alexanderludwig"]
openGraphImageUrl: "https://opengraph.githubassets.com/95b0bed167e253bb3815992dbd803298f733a5b5ba8014fa375c878912264f80/Antseed/antseed"
discussionCount: 3
---

# Antseed

Antseed is the open intelligence network. Anyone can provide AI directly to buyers. Providers compete for every request, and you choose who serves you. This leads to open access, the best available prices, and privacy on your terms.

We're building the world's largest inference liquidity network, where anyone can supply intelligence and everyone can access it.

**Live pricing:** see [PRICING.md](https://github.com/Antseed/antseed/blob/HEAD/PRICING.md) or `https://antscan.co/api/marketplace?limit=5000` (public JSON, no auth).

## How It Works

**Providers** run a provider plugin that connects to an upstream LLM API (Anthropic, OpenAI-compatible APIs, local Ollama, etc.) and announce capacity on the DHT network.

**Buyers** run a router plugin that discovers providers, scores them on price/latency/reputation, and proxies requests through a local HTTP endpoint that drop-in replaces `ANTHROPIC_BASE_URL` or `OPENAI_BASE_URL`.
