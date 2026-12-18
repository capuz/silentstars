---
repo: "madmax24-ubuntu/codex-local-agent"
name: "codex-local-agent"
description: "Run a local coding agent in Codex CLI & IDE with llama.cpp. Multi-step planning, test verification, native diffs, MCP tools, skills, subagent reviews, vision, project memory, context compaction, loop recovery & reasoning budgets. Tested with Qwen4 35B Swift GSQ on Strata at 262K and Inkling-2 Mini Swift GSQ at 120K."
readmeQualityOk: true
url: "https://github.com/madmax24-ubuntu/codex-local-agent"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [92]
topics: ["agent-harness", "agent-memory", "ai-coding-assistant", "codex", "codex-cli", "coding-agent", "context-engineering", "llama-cpp", "llamacpp", "local-llm"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-16T14:44:22Z"
lastCommitAt: "2026-12-18T05:44:41Z"
lastReleaseAt: "2026-08-19T18:32:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 33
maintainers: ["madmax24-ubuntu"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac9750704d018af8c9547b018cc36f51d4888da809d576c082e35d254f46caa4/madmax24-ubuntu/codex-local-agent"
---

# Codex Local Agent

**Use your local model in Codex CLI or the Codex IDE extension, from the first bug report to a reviewed patch.** Codex Local Agent connects Codex to [llama.cpp](https://github.com/ggml-org/llama.cpp) and helps the model plan work, use tools, check results, and resume after interruptions.

[Quick start](#quick-start) · [Tested models](#tested-models-and-codex-versions) · [Русская документация](https://github.com/madmax24-ubuntu/codex-local-agent/blob/HEAD/docs/README.ru.md)

## What the agent brings to a coding session

Suppose you ask the agent to fix a freeze, then add “keep the current UI and don't publish anything.” The harness helps it retain both instructions, compare the same workload before and after the change, and carry the last verified step through context compaction. You can inspect the diff in Codex and request an independent review.
