---
repo: "drtikov/microbrainsforagents"
name: "microbrainsforagents"
description: "Sub-2ms CPU safety shield & smart tool router for AI agents (Claude Code, MCP). Stops bugs, destructive shell commands, and leaked secrets before execution—saving tokens, money, and your machine."
readmeQualityOk: true
url: "https://github.com/drtikov/microbrainsforagents"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["ai-agents", "conformal-prediction", "edge-ai", "llm-orchestration", "micro-transformer", "mixture-of-experts", "numpy", "opencl", "vector-symbolic-architecture", "zero-gpu"]
stars: 47
forks: 6
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-11-17T21:09:58Z"
lastCommitAt: "2026-11-28T12:11:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 38
maintainers: ["drtikov", "indrad3v4"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b22363871bede4e0557787e78ce3ba510efeace30d5488bf19b8648a488c656/drtikov/microbrainsforagents"
discussionCount: 2
---

# Aetheris Microbrains

**Aetheris Microbrains** is a deterministic, sub-2ms pre-flight policy engine and cache-aware tool router for autonomous LLM coding agents (**Claude Code**, **Cursor**, **Devin**, **Cline**, **MiniMax Code**, **Ouroboros**, **Prime Agent**, **ZCode**, **Google Antigravity**, **Codex**, **OpenClaw**, **OpenCode**, **Kilo Code**, **Pi**, **OMP (Oh My Pi)**, **Qoder**, **Qwen Code**, **Hermes Agent**, **DeepSeek Harness**, **SWE-agent**, **OpenHands**).

It sits directly in front of tool execution and shell invocation. By analyzing diffs via polyglot AST and structural scanners (Python, JS/TS, Go, Rust, SQL, Terraform, Dockerfile), checking supply-chain deferred execution targets, and tokenizing shell commands via wrapper-aware inspection before execution, it intercepts syntax errors, destructive commands, and secret exfiltration locally on CPU—saving expensive multi-turn error recovery loops and prompt tokens.

> 📄 **Technical White Paper:** Read the full architecture, empirical trade-offs, and research agenda in [**WHITEPAPER.md**](https://github.com/drtikov/microbrainsforagents/blob/HEAD/WHITEPAPER.md).
