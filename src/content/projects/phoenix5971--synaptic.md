---
repo: "PhoeniX5971/synaptic"
name: "synaptic"
description: "Provider-neutral Python framework for LLM agents: one API across OpenAI, Anthropic, Gemini, Vertex AI, DeepSeek, Together and xAI, with tools, MCP, subagents, a replayable run ledger, and at-most-once tool recovery."
readmeQualityOk: true
url: "https://github.com/PhoeniX5971/synaptic"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-09-15T20:44:36Z"
lastCommitAt: "2026-12-13T19:17:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 62
maintainers: ["PhoeniX5971"]
openGraphImageUrl: "https://opengraph.githubassets.com/c349e52121d1b36075bb1c1efc745704367e87586913287f87707036b3449b72/PhoeniX5971/synaptic"
---

# Synaptic

Synaptic is a small Python framework for building LLM applications with a
provider-neutral `Model`, typed conversation memory, tool/function calling,
multi-turn agents, streaming events, and lightweight workflow helpers.

## Install

```bash
git clone https://github.com/PhoeniX5971/synaptic.git
cd synaptic
pip install -e ".[openai]"
```

Python 3.11+ is the declared floor. The test and typing gate passes on CPython 3.11,
3.12, 3.13 and 3.14 on Linux x86_64 with the pinned SDKs; installs are checked on 3.13.
CI also passes on macOS and Windows. Live provider services are unmeasured.
Core installation (`pip install -e .`) includes no provider SDKs.
Choose extras: `openai`, `deepseek`, `claude`, `gemini`, `vertex`, `together`, `xai`,
`mcp`, `otel`, or `all`. Pass credentials explicitly or configure the chosen SDK environment;
Synaptic does not load `.env` files. See [runtime contracts](https://github.com/PhoeniX5971/synaptic/blob/HEAD/docs/contracts.md),
[migrations](https://github.com/PhoeniX5971/synaptic/blob/HEAD/docs/migration.md), and [measured support and limitations](https://github.com/PhoeniX5971/synaptic/blob/HEAD/docs/support.md).
