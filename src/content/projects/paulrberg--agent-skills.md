---
repo: "PaulRBerg/agent-skills"
name: "agent-skills"
description: "PRB's collection of agent skills"
readmeQualityOk: true
url: "https://github.com/PaulRBerg/agent-skills"
language: "Rust"
languages: ["Rust"]
languagePcts: [62]
topics: ["agent-skills", "ai-agents"]
stars: 107
forks: 13
openIssues: 5
closedIssues: 17
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-02-05T12:04:24Z"
lastCommitAt: "2026-12-28T13:51:08Z"
lastReleaseAt: "2026-10-22T13:31:52Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 95
undervaluedScore: 45
maintainers: ["PaulRBerg"]
openGraphImageUrl: "https://opengraph.githubassets.com/4583bdfff3b44130918e41f3633dde00d1e28495553a97c736f8a3e4ace17548/PaulRBerg/agent-skills"
---

# Agent Skills

PRB's collection of AI agent skills and the CLIs they rely on. Designed to work across agents, but primarily built for
[Claude Code](https://claude.com/product/claude-code) and [Codex](https://github.com/openai/codex).

> [!WARNING] This catalog intentionally reflects Paul's preferred tools, defaults, safety boundaries, and writing voice;
> it is not a neutral template. If you install it, review every workflow and customize it for your stack and agents. No
> warranties, guarantees, or support are provided — use at your own risk.

## Installation

```sh
bunx skills add PaulRBerg/agent-skills
```

Install the CLIs on macOS or Linux with Rust nightly:

```sh
cargo +nightly install --locked --git https://github.com/PaulRBerg/agent-skills ai-commit ai-coord ai-handoff ai-skillet
```

On macOS, also install desktop notifications:

```sh
cargo +nightly install --locked --git https://github.com/PaulRBerg/agent-skills ai-notify
```
