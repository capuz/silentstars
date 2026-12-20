---
repo: "madmax24-ubuntu/codex-local-agent"
name: "codex-local-agent"
description: "Run a local coding agent in Codex CLI & IDE with llama.cpp. Multi-step planning, test verification, native diffs, MCP tools, skills, subagent reviews, vision, project memory, context compaction, loop recovery & reasoning budgets. Tested with Qwen4 35B Swift GSQ on Strata at 262K and Inkling-2 Mini Swift GSQ at 120K."
readmeQualityOk: true
url: "https://github.com/madmax24-ubuntu/codex-local-agent"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [94]
topics: ["agent-harness", "agent-memory", "ai-coding-assistant", "codex", "codex-cli", "coding-agent", "context-engineering", "llama-cpp", "llamacpp", "local-llm"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-16T14:44:22Z"
lastCommitAt: "2026-12-20T09:39:21Z"
lastReleaseAt: "2026-08-19T18:32:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 36
maintainers: ["madmax24-ubuntu"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac9750704d018af8c9547b018cc36f51d4888da809d576c082e35d254f46caa4/madmax24-ubuntu/codex-local-agent"
---

# Codex Local Agent

**Use your local model in Codex CLI or the Codex IDE extension, from the first bug report to a reviewed patch.** Codex Local Agent connects Codex to [llama.cpp](https://github.com/ggml-org/llama.cpp) and helps the model plan work, use tools, check results, and resume after interruptions.

[Quick start](#quick-start) · [Tested models](#tested-models-and-codex-versions) · [Русская документация](https://github.com/madmax24-ubuntu/codex-local-agent/blob/HEAD/docs/README.ru.md)

## Windows x64 · One-click setup

**[Download Install-Windows.cmd](https://github.com/madmax24-ubuntu/codex-local-agent/releases/download/v2.2.1/Install-Windows.cmd)** · [Portable ZIP](https://github.com/madmax24-ubuntu/codex-local-agent/releases/download/v2.2.1/codex-local-agent-v2.2.1.zip)

Start your llama.cpp server and double-click the downloaded installer. It checks the archive's SHA-256, installs under `%LOCALAPPDATA%\CodexLocalAgent`, opens VS Code and adds a desktop shortcut. The default server is `http://127.0.0.1:8080`. If it is unavailable, enter the URL of your trusted server. Choose a model if prompted. Open your project folder in the new window and select Codex.
