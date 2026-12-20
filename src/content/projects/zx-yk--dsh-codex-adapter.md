---
repo: "zx-yk/dsh-codex-adapter"
name: "dsh-codex-adapter"
description: "Dispatch tasks from Claude Code / Codex to DSH agents as native subagents with live progress; configure dispatch defaults, execution mode, and vision / image-generation access, installed into the host in one click."
originalDescription: "Dispatch tasks from Claude Code / Codex to DSH agents as native subagents with live progress; configure dispatch defaults, execution mode, and vision / image-generation access, installed into the host in one click."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zx-yk/dsh-codex-adapter"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [92]
topics: ["claude-code", "codex", "deepseek-harness", "dsh", "mcp", "plugin", "subagent", "windows", "dsh-plugin"]
stars: 5
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-11-21T08:32:29Z"
lastCommitAt: "2026-12-20T09:35:13Z"
lastReleaseAt: "2026-11-21T11:57:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 59
undervaluedScore: 57
maintainers: ["zx-yk"]
openGraphImageUrl: "https://opengraph.githubassets.com/ddbd66841d1632c823bd7ffe0847a0ce86c2890276e57c7570f59fae2eaa43bb/zx-yk/dsh-codex-adapter"
---

> Compatibility: Tested and passing on DSH `0.2.2-rc.5`. Older hosts can still do ordinary dispatch, but they may lack `agents.resume` / `agent.steer`. In that case `dsh_worker_continue` and `dsh_worker_message` will raise an error directly instead of pretending to succeed. See [docs/COMPATIBILITY.md](https://github.com/zx-yk/dsh-codex-adapter/blob/HEAD/docs/COMPATIBILITY.md).

## Worker Sessions

A hub worker is a real DSH agent session. For `dsh_worker_continue`, `dsh_worker_message`, `dsh_worker_log`, and optional leases, see [docs/WORKER_SESSIONS.md](https://github.com/zx-yk/dsh-codex-adapter/blob/HEAD/docs/WORKER_SESSIONS.md).

## Why use it

[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH) is an open-source agent framework with built-in tools, sandboxing, presets, and session history. DSH Adapter turns these agents into capabilities that your current host can call directly.
