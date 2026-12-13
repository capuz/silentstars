---
repo: "fongap-labs/ai-gateway"
name: "ai-gateway"
description: "Serverless AI gateway on Cloudflare Workers for resilient access through rate limits and failures"
originalDescription: "Serverless AI gateway on Cloudflare Workers for resilient access through rate limits and failures"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/fongap-labs/ai-gateway"
homepage: "https://api.135468.xyz"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [46, 46]
topics: ["ai-gateway", "anthropic", "cloudflare-workers", "failover", "llm-gateway", "multi-provider", "openai", "rate-limiting", "load-balancing", "serverless"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 42
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-19T04:21:02Z"
lastCommitAt: "2026-12-13T19:17:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 63
maintainers: ["fongap"]
openGraphImageUrl: "https://opengraph.githubassets.com/744bea4c2c4932302dc79200cfa831b6e416d66f72bbb931061b2a922c8841e2/fongap-labs/ai-gateway"
---

# AI Gateway

**A self-hosted AI API gateway based on Cloudflare Workers that consolidates multiple model providers, keys, and quotas into a unified OpenAI / Anthropic compatible entry point.**

[Quick Start](#快速开始) · [Configuration](https://github.com/fongap-labs/ai-gateway/blob/HEAD/docs/operations/configuration.md) · [Deployment Docs](https://github.com/fongap-labs/ai-gateway/blob/HEAD/docs/operations/deployment.md) · [Security Policy](https://github.com/fongap-labs/ai-gateway/blob/HEAD/SECURITY.md)

## What is this

AI Gateway is designed for individuals, families, and small trusted teams. It suits consolidating the free quotas and paid API Tokens offered by multiple service providers into your own gateway. Clients use one gateway address and their own access key, and do not need to hold upstream keys.

It is not a public API resale service, and it does not provide user billing, multi-tenant organizations, or enterprise-grade permission management. **Self-hosting does not mean zero cost**: Cloudflare resource usage, upstream API fees, and quota limits are borne by the operator.
