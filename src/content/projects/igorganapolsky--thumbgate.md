---
repo: "IgorGanapolsky/ThumbGate"
name: "ThumbGate"
description: "ThumbGate Pre-Action Checks, the guardrail and learning layer for Claude Code, deny catastrophic commands and secret leaks by default."
readmeQualityOk: true
url: "https://github.com/IgorGanapolsky/ThumbGate"
homepage: "https://thumbgate.ai"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [87]
topics: ["ai-safety", "developer-tools", "ai-agents", "guardrails", "thompson-sampling", "agent-reliability", "claude-code", "feedback-loop", "mcp", "mcp-server"]
stars: 34
forks: 9
openIssues: 15
closedIssues: 139
watchers: 1
contributors: 9
recentReleases: 0
createdAt: "2026-03-03T18:13:26Z"
lastCommitAt: "2026-12-15T23:40:10Z"
lastReleaseAt: "2026-03-21T17:36:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 98
undervaluedScore: 53
maintainers: ["IgorGanapolsky", "dependabot[bot]", "linear-code[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1171892905/e84744b4-880b-42ea-a626-f8d726997e44"
fundingLinks: ["GITHUB:https://github.com/IgorGanapolsky", "BUY_ME_A_COFFEE:https://buymeacoffee.com/igorganapolsky", "CUSTOM:https://iganapolsky.gumroad.com/l/tjovof"]
discussionCount: 4
---

# ThumbGate 👍 👎

  ThumbGate checks an AI coding agent's actions before they run. It is plain code in the PreToolUse hook on your machine, so the decision does not depend on the model's judgment. It is the local-first Pre-Action Checks engine: it runs in the PreToolUse hook to evaluate the proposed tool call before execution, so costly mistakes are caught before they happen. A 👎 with a reason becomes a saved rule that is flagged before the next matching action, in any session. On a Team plan those rules become shared policy with an audit trail.

Claude Code and Cursor shell gates tested. Codex and Gemini CLI hooks wired, untested end to end. MCP-only clients are advisory. See the [host matrix](https://thumbgate.ai/host-matrix).

## Why a hook and not a prompt

A rule in a system prompt is a request to the model. A hook is code the model cannot talk its way past.
