---
repo: "pydantic/genai-prices"
name: "genai-prices"
description: "Calculate prices for calling LLM inference APIs."
readmeQualityOk: true
url: "https://github.com/pydantic/genai-prices"
language: "Python"
languages: ["Python"]
languagePcts: [62]
stars: 425
forks: 160
openIssues: 41
closedIssues: 147
watchers: 4
contributors: 84
recentReleases: 0
createdAt: "2025-06-21T12:54:40Z"
lastCommitAt: "2026-11-30T15:19:32Z"
lastReleaseAt: "2025-08-06T18:05:07Z"
status: "thriving"
tags: []
healthScore: 94
undervaluedScore: 37
maintainers: ["dsfaccini", "Kludex", "genai-prices-automation[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/00e6f103af346fe6870ef7bf18ee3fe6bf0479d24791043d9223fd77e08d1a23/pydantic/genai-prices"
---

Calculate prices for calling LLM inference APIs.

## Features

- Advanced logic for matching on model and provider IDs to maximise the chance of using the correct model
- Support for historic prices and prices changes, e.g. we have the prices for o3 before and after its price changed
- Support for variable daily prices, e.g. we support calculating deepseek prices even with off-peak pricing
- tiered pricing support for Gemini models where you pay a separate price for very large contexts
- support for [identifying price discrepancies](https://github.com/pydantic/genai-prices/blob/HEAD/prices/README.md) from other sources
- Python package, CLI
- JavaScript/TypeScript package, CLI
- Go package
- Rust crate
- TODO: API and web UI

### Providers

The following providers are currently supported:

[comment]: <> (providers-start)
