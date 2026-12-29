---
repo: "aulite-ai/aulite"
name: "aulite"
description: "Self-hosted proxy for LLM calls that records every request in a hash-chained, tamper-evident audit log and flags EU AI Act and GDPR risks. PDF and JSON reports, 143 rules for all 8 Annex III areas. Apache-2.0."
readmeQualityOk: true
url: "https://github.com/aulite-ai/aulite"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["ai-governance", "anthropic", "audit", "compliance", "docker", "eu-ai-act", "gdpr", "hono", "llm", "open-source"]
stars: 250
forks: 0
openIssues: 0
closedIssues: 3
watchers: 3
contributors: 2
recentReleases: 6
createdAt: "2026-03-22T18:23:32Z"
lastCommitAt: "2026-12-29T15:42:28Z"
lastReleaseAt: "2026-12-29T15:42:31Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 32
maintainers: ["el1ght"]
openGraphImageUrl: "https://opengraph.githubassets.com/de11490d85dbdda92816afafcebc19e4387bd18a97bb9d40f3c71258c3c4bda3/aulite-ai/aulite"
---

[Documentation](https://github.com/aulite-ai/aulite/blob/HEAD/docs/) · [Quick Start](#quick-start) · [Configuration](https://github.com/aulite-ai/aulite/blob/HEAD/docs/configuration.md) · [API Reference](https://github.com/aulite-ai/aulite/blob/HEAD/docs/api-reference.md)

---

Aulite is a transparent HTTP proxy that sits between your application and any AI provider. It screens every request and response for wording that points to EU AI Act risks, logs everything into a tamper-evident, hash-chained audit trail, and turns that log into PDF reports structured by the articles of the Act.

Your application changes one URL. Everything else works exactly as before.

```python
client = OpenAI(
    base_url="http://localhost:3000/v1",  # Aulite instead of OpenAI
    api_key="your-aulite-key"
)
```

## Why

The EU AI Act (Regulation (EU) 2024/1689) requires high-risk AI systems to log their operation (Art. 12) and their deployers to keep those logs and monitor the system (Art. 26). After the amendments of Regulation (EU) 2026/1744:
