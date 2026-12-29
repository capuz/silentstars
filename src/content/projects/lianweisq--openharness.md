---
repo: "LianWeiSQ/openharness"
name: "openharness"
description: "Single-binary Rust agent runtime & HTTP/SSE sidecar (6.7 MiB): ContextPack output folding, ExecutionGuard loop/budget gates, durable turns & MCP."
readmeQualityOk: true
url: "https://github.com/LianWeiSQ/openharness"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["agent-harness", "agent-runtime", "ai-agents", "context-engineering", "llm-ops", "mcp", "rust"]
stars: 29
forks: 4
openIssues: 0
closedIssues: 87
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-03-10T02:00:07Z"
lastCommitAt: "2026-12-29T15:44:47Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 40
maintainers: ["LianWeiSQ"]
openGraphImageUrl: "https://opengraph.githubassets.com/32f8b7705034f3ace57faf5345ea7f79d94abf16873e1452c10de9fda8ed748e/LianWeiSQ/openharness"
---

# OpenHarness

OpenHarness runs a coding or diagnostics agent as a single Rust executable, `openharness`. Use it from a terminal, connect a host app over HTTP/SSE, or open OpenHarness Studio in a browser. The runtime keeps a durable record of each turn and can load verified experience from earlier work.

**Version 0.3 changes the default permissions.** `open-evolve` lets an agent write files, run commands and clean up scratch files without asking. Use an isolated, disposable workspace for untrusted code. Use `--strict` to require approval for writes and shell commands.

> 中文导览　`openharness` 默认使用开放进化模式，可在工作区编写、运行和验证工具。处理需要人工审批的任务时，请使用 `openharness serve --strict`。集群预设禁用自由 Shell。跨局经验由带作用域和校验指纹的 `.openharness` 快照传递。

## Try it offline

Build from the repository root. The doctor and bundle verifier run locally. The two Python examples start loopback model servers and exercise real approvals, SSE, artifact paging and loop detection.
