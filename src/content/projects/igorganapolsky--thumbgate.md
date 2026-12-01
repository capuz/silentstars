---
repo: "IgorGanapolsky/ThumbGate"
name: "ThumbGate"
description: "ThumbGate Pre-Action Checks block risky actions and unchecked claims, hard-block detected secret leaks and catastrophic commands, and block all in strict mode."
readmeQualityOk: true
url: "https://github.com/IgorGanapolsky/ThumbGate"
homepage: "https://thumbgate.ai"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [87]
topics: ["ai-safety", "developer-tools", "ai-agents", "guardrails", "thompson-sampling", "agent-reliability", "claude-code", "codex", "cursor", "feedback-loop"]
stars: 34
forks: 9
openIssues: 23
closedIssues: 65
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2026-03-03T18:13:26Z"
lastCommitAt: "2026-12-01T21:48:08Z"
lastReleaseAt: "2026-03-21T17:36:58Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded"]
healthScore: 95
undervaluedScore: 50
maintainers: ["IgorGanapolsky", "jnrahme", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1171892905/1c37dd58-9dc3-4332-b5ed-d563567a7112"
fundingLinks: ["GITHUB:https://github.com/IgorGanapolsky", "BUY_ME_A_COFFEE:https://buymeacoffee.com/igorganapolsky", "CUSTOM:https://iganapolsky.gumroad.com/l/tjovof"]
discussionCount: 4
---

# ThumbGate 👍 👎

  It checks every tool call your agent is about to make and stops the dangerous ones before they run.

## What it does

**ThumbGate checks an AI coding agent's actions before they run.** Catastrophic commands and secret leaks are denied; your thumbs-downs become checks on the next matching command. One wrong tool call can wipe a directory, leak a key, or push broken code.

ThumbGate is the local-first **Pre-Action Checks** engine for AI coding agents. It runs in the PreToolUse hook to evaluate the proposed tool call before execution — so costly mistakes can be caught before they happen.

- **Blocks the worst commands out of the box:** secret leaks, force-push, `git reset --hard`, `rm -rf` on home or root, `DROP TABLE`.
- **Holds after your 👎:** the command your agent just ran is held until you say go ahead.
- **Checks some claims:** in Claude Code, a reply that says "deployed" with no proof, or states that something is open or running with no check, is sent back to the agent.
- **Runs on your machine:** no account and no cloud needed for the checks.
