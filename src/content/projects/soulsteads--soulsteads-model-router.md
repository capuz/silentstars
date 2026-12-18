---
repo: "soulsteads/soulsteads-model-router"
name: "soulsteads-model-router"
description: "Route OpenAI-compatible requests across your inference servers. Match each request to a model with the right capabilities and available capacity."
readmeQualityOk: true
url: "https://github.com/soulsteads/soulsteads-model-router"
homepage: "https://soulsteads.github.io/soulsteads/#model-router"
language: "Rust"
languages: ["Rust"]
languagePcts: [77]
topics: ["llm-router", "llm-router-utils", "llm-routing", "capacity", "llm", "load-balancer", "local-ai", "self-hosted", "codex", "docker"]
stars: 6
forks: 3
openIssues: 4
closedIssues: 46
watchers: 1
contributors: 4
recentReleases: 2
createdAt: "2026-10-14T00:22:28Z"
lastCommitAt: "2026-12-18T15:07:10Z"
lastReleaseAt: "2026-11-24T20:10:15Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 69
maintainers: ["soulsteads", "scottgl9", "clawmander"]
openGraphImageUrl: "https://opengraph.githubassets.com/50d0b46e260ffd4955b08bdbe1dbf272f2cf8e887bc39197883170d721f21ab0/soulsteads/soulsteads-model-router"
---

# Soulsteads Model Router

**[Setup](https://github.com/soulsteads/soulsteads-model-router/blob/HEAD/docs/SETUP.md) · [Routing](https://github.com/soulsteads/soulsteads-model-router/blob/HEAD/docs/ROUTING.md) · [All guides](https://github.com/soulsteads/soulsteads-model-router/blob/HEAD/docs/README.md)**

## What you can do

### Model Router and Gateway have different jobs

The **Soulsteads Model Router** routes OpenAI-compatible inference requests to backends you configure; it does not download, start, or run models. Run your inference backend separately, configure its endpoint in the router config, then validate the config before serving traffic.

The **Soulsteads Gateway** is a separate control surface for use of external service operations. It is not an inference backend, and the Model Router does not provide Gateway operations.
