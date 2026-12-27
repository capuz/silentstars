---
repo: "zsjs110110-cpu/dsh-cross-session-approval"
name: "dsh-cross-session-approval"
description: "Cross-session task dispatch plugin for DeepSeek Harness 0.2.x: ten tools (spawn/send/reply/list/read/status/broadcast/rename/archive/approve) + cross-session approval bridge + cs_ short aliases + agent_preset custom modes (v0.3.8)"
originalDescription: "跨会话派活插件 for DeepSeek Harness 0.2.x：十工具（spawn/send/reply/list/read/status/broadcast/rename/archive/approve）+ 跨会话审批桥 + cs_ 短别名 + agent_preset 自定义模式（v0.3.8）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zsjs110110-cpu/dsh-cross-session-approval"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["agent-orchestration", "cross-session", "deepseek-harness", "dsh", "mcp", "plugin", "dsh-plugin"]
stars: 10
forks: 2
openIssues: 3
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-10-06T12:31:46Z"
lastCommitAt: "2026-12-27T10:38:52Z"
lastReleaseAt: "2026-11-07T12:44:06Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 32
maintainers: ["zsjs110110-cpu"]
openGraphImageUrl: "https://opengraph.githubassets.com/59a521fe632999b1342e3f2bd75310777ffcfa0794a34319c99478ab046289ca/zsjs110110-cpu/dsh-cross-session-approval"
---

# dsh-cross-session-approval (0.3.14)

A cross-session task dispatch plugin (bundle) for DeepSeek Harness (DSH) **0.2.x / 0.3.x / 0.4.x**, providing **10 tools**: creating top-level persistent sessions, sending tasks, returning results, querying status and messages, listing sessions, batch delivery, renaming, archiving, and cross-session approval.

The plugin includes a cross-session approval bridge, child-session permission clamping (A: three-dimensional check before publishing; F: derivation entry point), and `cs_` base62 aliases for session addressing. After creating a task, you can continue with the current session, and task results come back as reply messages.

Dispatch records are saved in `<workspace>/.cross-session/registry.json`, written via a temporary file followed by an atomic rename. They contain task bodies and reply summaries, may involve sensitive information, and should be kept as workspace-local data. If reading the registry fails, operations that depend on that read are blocked. If writing fails, a warning is issued, and deliveries that have already completed are not retracted because of it.
