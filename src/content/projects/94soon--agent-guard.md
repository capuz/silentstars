---
repo: "94soon/agent-guard"
name: "agent-guard"
description: "Real-time secret-leak guardrails for AI coding agents (Claude Code, Codex), Git hooks, and CI."
readmeQualityOk: true
url: "https://github.com/94soon/agent-guard"
homepage: "https://agent-guard.94soon.dev"
language: "Shell"
languages: ["Shell", "Rust"]
languagePcts: [72, 23]
topics: ["ai-agents", "claude-code", "claude-code-plugin", "codex", "devsecops", "github-actions", "gitleaks", "pre-commit-hook", "secret-scanning"]
stars: 52
forks: 0
openIssues: 43
closedIssues: 132
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-05-03T11:48:25Z"
lastCommitAt: "2026-12-27T09:37:51Z"
lastReleaseAt: "2026-05-08T08:56:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "under_pressure"]
healthScore: 95
undervaluedScore: 41
maintainers: ["JeongJaeSoon", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1227952190/93771c6d-94ef-4790-9082-2848278ee95c"
fundingLinks: ["GITHUB:https://github.com/JeongJaeSoon"]
---

English · [한국어](https://github.com/94soon/agent-guard/blob/HEAD/README.ko.md) · [日本語](https://github.com/94soon/agent-guard/blob/HEAD/README.ja.md)

**A local-first guardrail that keeps AI coding agents from leaking your secrets.**

> Blocks risky `.env` reads, masks secret-like output, and scans changes before they reach Git. No hosted account, no telemetry.

---

Agent Guard is a local-first guardrail for Claude Code, Codex, Git hooks,
GitHub Actions, and direct shell use. It blocks common secret-exposure paths
before a supported tool runs, redacts supported tool output, and scans changed
files after mutations. It uses `gitleaks` and portable shell; it has no hosted
account, telemetry collector, or developer service.

It is a defense-in-depth boundary. Keep GitHub Secret Scanning, Push
Protection, review, and normal credential management in place. Agent Guard is
not a vault, DLP system, EDR, or credential rotator.

![Agent Guard in Claude Code: the agent's Bash `cat` and Read of a .env holding a private key are blocked, and the user's own `! cat .env` prints the key as [REDACTED] (shell integration enabled)](docs/demo.gif)
