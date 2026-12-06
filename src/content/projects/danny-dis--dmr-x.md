---
repo: "danny-dis/dmr-X"
name: "dmr-X"
description: "Universal AI model routing and orchestration platform — route any LLM request to the best provider, auto-discover models, and manage free-tier routing"
readmeQualityOk: true
url: "https://github.com/danny-dis/dmr-X"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
stars: 6
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-05-18T14:22:00Z"
lastCommitAt: "2026-12-06T12:25:28Z"
lastReleaseAt: "2026-12-06T10:34:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 62
maintainers: ["danny-dis"]
openGraphImageUrl: "https://opengraph.githubassets.com/2efd9588351ac57642ea03df474fe0c0a6d563ad06b554923a4bf6e58c1d350b/danny-dis/dmr-X"
---

# DMR-X

DMR-X is a self-hosted AI gateway. Clients send OpenAI-compatible requests to one endpoint and the gateway converts between wire formats, picks a provider and model, retries the next candidate when one fails, and records what each tenant spent. It runs as a single Bun process backed by one SQLite file. There is no Redis, Postgres, or message queue to operate.

The gateway is the product. Around it sit a web dashboard, an MCP server with A2A support, an optional agent runtime, and Python and Go SDKs. All of them talk to the same gateway.

Current release: v0.5.22. The catalog in `packages/provider-catalog` lists 145 provider templates, and 46 concrete adapters ship in `services/adapters`. Templates without a dedicated adapter still work through the generic OpenAI and Anthropic adapters as soon as you configure a base URL and a key.

DMR-X stands on its own. ATHENA, ARGUS, Ghost Factory, Claude Code, Codex, and your own applications can all call it, and none of them are required for it to run.
