---
repo: "balcsida/pi-provider-litellm"
name: "pi-provider-litellm"
description: "LiteLLM proxy provider extension for Pi"
readmeQualityOk: true
url: "https://github.com/balcsida/pi-provider-litellm"
homepage: "https://pi.dev/packages/pi-provider-litellm"
language: "TypeScript"
languages: ["TypeScript", "Go"]
languagePcts: [54, 46]
topics: ["litellm", "pi-agent", "pi-extension"]
stars: 63
forks: 43
openIssues: 2
closedIssues: 40
watchers: 1
contributors: 28
recentReleases: 0
createdAt: "2026-04-28T07:41:30Z"
lastCommitAt: "2026-12-29T22:56:00Z"
lastReleaseAt: "2026-06-10T08:48:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 98
undervaluedScore: 49
maintainers: ["balcsida", "dependabot[bot]", "pwguler"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1223305175/aa51d020-d57f-4d29-8a74-b6f4bd4e8673"
---

# pi-provider-litellm

LiteLLM proxy native Provider extension for [Pi](https://pi.dev). Pi 1.9.1+ is required; on older Pi, install `npm:pi-provider-litellm@4.10.0` (Pi 0.99.2 to 1.9.0) or `npm:pi-provider-litellm@3.4.0`.

Discovers models from self-hosted LiteLLM proxies and registers them under Pi providers. The default provider is `litellm`; optional aliases can register additional LiteLLM providers with separate credentials. Supports `/login litellm`, LiteLLM MCP tools, LiteLLM Skills Gateway prompt injection, budget status, image generation and classifier routes, and Google ADC token auth. A [Go port](#pig) brings it to PiG, without image generation and classifier routes. Tries `/model/info` first (admin endpoint with rich metadata), falls back to `/v1/models` (OpenAI-compatible) on 401/403/404 or an empty list, then tries `/health` plus per-endpoint `/model/info` for older LiteLLM proxies.
