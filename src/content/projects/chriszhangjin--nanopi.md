---
repo: "ChrisZhangJin/nanopi"
name: "nanopi"
description: "Tiny Rust port of Pi — a ~4 MB statically-linked coding agent CLI for old/low-resource Linux boxes. OpenAI + Anthropic providers, streaming tool calls (read/write/edit/bash), JSONL sessions, ratatui TUI, Agent Skills, Claude Code-style hooks, -p print mode."
readmeQualityOk: true
url: "https://github.com/ChrisZhangJin/nanopi"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["agent-skills", "ai-agent", "anthropic", "claude-code", "cli", "coding-agent", "deepseek", "jsonl", "llm", "musl"]
stars: 30
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 5
createdAt: "2026-08-05T04:16:09Z"
lastCommitAt: "2026-11-30T14:14:24Z"
lastReleaseAt: "2026-10-28T09:32:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 47
maintainers: ["ChrisZhangJin"]
openGraphImageUrl: "https://opengraph.githubassets.com/1c39506671df588e4e15ff216a7538594ef905d32c8bfcc73dae82f3d8bd5906/ChrisZhangJin/nanopi"
---

# nanopi

**No Node. No Python. No `node_modules`.**

A coding-agent CLI you can `scp` onto a box that has no runtime —
a single ~4 MB static Rust binary, ported from [Pi](https://github.com/earendil-works/pi).
Runs on Alpine, on CentOS 6, and anywhere `npm install` isn't an option.

**English** · [简体中文](https://github.com/ChrisZhangJin/nanopi/blob/HEAD/README_zh.md)

---

## Why nanopi?

- 🚫 **Zero runtime dependencies** — no Node, no Python, no package manager.
  Download one file, `chmod +x`, run.
- 🖥 **Runs on ancient boxes** — glibc 2.12+ (CentOS 6), or the fully static
  musl build on Alpine and anything else
- 🪶 **~4 MB static binary** — musl + LTO + strip (the download is 1.6 MB,
  UPX-packed)
- 🧬 **PI-parity** — mirrors [Pi](https://github.com/earendil-works/pi)'s surface: JSONL sessions, hooks, skills, `-p`, `/fork`, `/resume`
- 🔌 **Multi-provider** — any OpenAI-compatible endpoint (DeepSeek, ollama, vLLM, …) plus native Anthropic; `provider` / `api_kind` in `config.toml` pick the vendor and wire protocol explicitly when the base_url sniff isn't enough. A **leading** `<think>…</think>` block in the reply text (R1-lineage models — R1, its distills, QwQ, GLM, etc.
