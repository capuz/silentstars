---
repo: "DataDog/airedale"
name: "airedale"
description: "A tool to run developer experience focused experiments around your AI harness"
readmeQualityOk: true
url: "https://github.com/DataDog/airedale"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["python", "ai-tools", "developer-experience", "evaluation-framework"]
stars: 5
forks: 0
openIssues: 8
closedIssues: 7
watchers: 0
contributors: 272
recentReleases: 0
createdAt: "2026-07-02T08:11:24Z"
lastCommitAt: "2026-12-22T12:55:34Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 46
maintainers: ["RomainMuller", "dependabot[bot]", "gh-worker-campaigns-3e9aa4[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1159500b001d7d6a4fb9752df70a7cb2bcdcbef89aad1b29df709223b94c0e80/DataDog/airedale"
---

# airedale

> Config-driven evaluation harness for agentic LLM runs, reporting to Datadog
> LLM Observability Experiments.

`airedale` runs an evaluation matrix of **model × scenario × task**
through provider-native agentic SDKs, exposes MCP servers and Agent Skills to
the model, and reports every run to
[Datadog LLM Observability Experiments](https://docs.datadoghq.com/llm_observability/).

---

## What it does

Given two TOML files the harness:

1. **Builds the matrix** — every combination of `model × scenario × task`,
   optionally filtered by `--model`, `--scenario`, and `--task` flags.
2. **Runs each cell** with a provider-native agentic SDK: Anthropic models use
   [`claude-agent-sdk`](https://pypi.org/project/claude-agent-sdk/) (Claude Code);
   OpenAI models use [`openai-codex`](https://pypi.org/project/openai-codex/).
   A scenario with `harness = "pi"` runs its models through the
   [pi](https://pi.dev) coding agent instead.
   MCP servers and skills are passed natively — no custom tool-calling loop.
3. **Scores each run** with a per-criterion LLM-as-judge
   (`RubricEvaluator`). Each criterion is an independent judge call; the final
   score is the mean across criteria.
