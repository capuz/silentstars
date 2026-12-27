---
repo: "lunati228/CLI-Subagents"
name: "CLI-Subagents"
description: "Give your coding agent subagents in your other agent CLIs and accounts, all sharing the same tools. Plugin for Claude Code, Codex and Antigravity; MCP server for any other client."
readmeQualityOk: true
url: "https://github.com/lunati228/CLI-Subagents"
language: "Python"
languages: ["Python"]
languagePcts: [94]
topics: ["ai-agents", "claude-code", "claude-code-plugin", "codex", "mcp", "mcp-server", "multi-account", "subagents", "antigravity", "gemini"]
stars: 24
forks: 8
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-14T01:45:44Z"
lastCommitAt: "2026-12-27T04:05:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 34
maintainers: ["lunati228"]
openGraphImageUrl: "https://opengraph.githubassets.com/f573b94e362792e55c7a32f282c11aeaccab30f63b9cef990936b6d36c251eb4/lunati228/CLI-Subagents"
---

# CLI Subagents

Give your coding agent subagents that run in your other agent CLIs and on your other accounts, all with the same tools.

CLI Subagents manages the subscriptions and integrations you already pay for, so any of your agents can start any other: Claude Code can hand work to Codex, Gemini or a model through OpenCode, Codex can start Claude, and so on. You stay in the agent you work in. It is an alternative to multi-agent apps such as T3 Code, with more control: for every job you choose the CLI, account, model, effort and access, and you set the limits, spend caps and review rules each account runs under in one config file. Nothing in it assumes a particular set of accounts; you describe yours in that file.

Your main session, in Claude Code, Codex or Antigravity, can start subagents in Claude Code, Codex, Antigravity or OpenCode. Workers use your existing MCP servers and instructions. Accounts in the same CLI share its skills, plugins and settings too. When a pooled account runs out of quota, the work moves to the next one and carries on. OpenCode uses one profile; its free-model IP limit does not trigger account rotation.
