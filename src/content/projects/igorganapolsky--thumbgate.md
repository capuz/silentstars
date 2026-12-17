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
forks: 10
openIssues: 8
closedIssues: 153
watchers: 1
contributors: 9
recentReleases: 0
createdAt: "2026-03-03T18:13:26Z"
lastCommitAt: "2026-12-17T09:43:39Z"
lastReleaseAt: "2026-03-21T17:36:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 54
maintainers: ["IgorGanapolsky", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1171892905/e84744b4-880b-42ea-a626-f8d726997e44"
fundingLinks: ["GITHUB:https://github.com/IgorGanapolsky", "BUY_ME_A_COFFEE:https://buymeacoffee.com/igorganapolsky", "CUSTOM:https://iganapolsky.gumroad.com/l/tjovof"]
discussionCount: 4
---

# ThumbGate 👍 👎

  Catch a costly repeat mistake. Give a 👎 on a recorded command or tool action. For example, flag a migration with “Ask before running this in production.” ThumbGate needs a matching target to create a local check. A reason alone is insufficient. The PreToolUse hook compares proposed commands with your active checks. New checks warn by default. Free runs up to three learned checks. Run <code>thumbgate effect</code> to see how often mistakes recur.

Claude Code and Cursor shell gates tested. Codex and Gemini CLI hooks wired, untested end to end. MCP-only clients are advisory. See the [host matrix](https://thumbgate.ai/host-matrix).

## What is ThumbGate?

## Why a hook and not a prompt

A prompt asks the model to follow a rule. ThumbGate’s Pre-Action Checks evaluate the proposed tool call before execution, outside the model.
