---
repo: "cycleuser/OpenLaoKe"
name: "OpenLaoKe"
description: "A simple tool to use models to help on coding."
readmeQualityOk: true
url: "https://github.com/cycleuser/OpenLaoKe"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-04-03T15:04:16Z"
lastCommitAt: "2026-11-28T12:09:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 58
maintainers: ["cycleuser"]
openGraphImageUrl: "https://opengraph.githubassets.com/b3f040dfba831d92bd3597590c262b55a27c5f73e2e2d85de27799eaf3cd8f4d/cycleuser/OpenLaoKe"
---

# OpenLaoKe

> A terminal coding agent that follows [pi](https://github.com/earendil-works/pi)'s design — minimal, fast, extensible, implemented in Python.

## What OpenLaoKe is

OpenLaoKe **follows pi's design, implemented in Python**. It keeps pi's core idea — a tiny, opinionated agent loop that you extend yourself — and drops almost everything else.

- **pi's tool surface**: `Read`, `Write`, `Edit`, `Bash`, `Grep`, `Glob`, `ListDirectory`, `InvokeSkill`, and `PowerShell` — registered only where it can actually run (Windows, or a host with `pwsh`). On macOS and Linux you get 8 tools and no dead option.
- **pi's 23 built-in commands**, plus prompt templates and skills.
- **Session tree with branch / fork / clone / rewind**, backed by append-only files.
- **Prompt templates** (`/name` and `/prompt <name>`), with `$1`, `$@`, `${1:-default}`, `${@:N:L}`.
- **20+ providers, spoken natively** — Anthropic Messages, OpenAI Chat Completions, Google `generateContent`, AWS Bedrock and Cohere; the rest (DeepSeek, Ollama Cloud, Azure, xAI, Mistral, Groq, OpenRouter, Copilot, Aliyun, MiniMax, OpenCode Zen) ride the OpenAI format, and so do local servers (Ollama, LM Studio, vLLM).
