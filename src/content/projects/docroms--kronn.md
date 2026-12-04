---
repo: "DocRoms/Kronn"
name: "Kronn"
description: "Self-hosted control plane for AI coding agents (Claude Code, Codex, Gemini, Ollama). Shared MCPs, reusable workflows, AI audit that makes any repo AI-friendly. Engineering, not prompting : smaller prompts, fewer hallucinations, lower token bill."
readmeQualityOk: true
url: "https://github.com/DocRoms/Kronn"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [65, 28]
topics: ["ai-tools", "claude-code", "code-audit", "codex", "developer-tools", "developer-tools-ai-agent", "gemini", "llm-tooling", "model-context-protocol", "ollama"]
stars: 21
forks: 5
openIssues: 337
closedIssues: 227
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-03-05T20:40:56Z"
lastCommitAt: "2026-12-04T18:57:20Z"
lastReleaseAt: "2026-04-07T21:11:59Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded"]
healthScore: 87
undervaluedScore: 48
maintainers: ["DocRoms", "adrienmerignac"]
openGraphImageUrl: "https://opengraph.githubassets.com/318290cf94ae137a85dfdd1dcd7005919bd640f71a34678b4e302879df0d3eec/DocRoms/Kronn"
fundingLinks: ["KO_FI:https://ko-fi.com/docroms"]
---

&nbsp;

**Run your coding agents (Claude Code, Codex, Gemini CLI, OpenCode…), local models with Ollama and HTTP providers such as LiteLLM, NVIDIA and OpenRouter from one self-hosted dashboard, with shared MCPs, encrypted secrets, multi-agent rooms and repeatable workflows.**

- **One tab instead of five terminals:** every agent shares the same MCPs *(Model Context Protocol, the open standard agents use to reach tools and data)*, secrets and project context.
- **Code where code is enough:** workflows run the mechanical steps without tokens and give each agent a small, bounded prompt. See [the Kronn way](https://github.com/DocRoms/Kronn/blob/HEAD/docs/guides/the-kronn-way.md).
- **Your machine, your rules:** agents run in an OS sandbox that hides Kronn's vault, at the trust level you choose; with Ollama, nothing leaves your laptop.

> **Status: 0.15.3 (current release).** Functional but pre-1.0. Breaking changes happen between minor versions; patch versions are safe.
> **License: AGPL-3.0.** Using Kronn locally to build *your own* product is fine; the copyleft only kicks in if you distribute a modified Kronn to others. See [License notes](#license-notes-agpl-30).
