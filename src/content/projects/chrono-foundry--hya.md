---
repo: "chrono-foundry/hya"
name: "hya"
description: "Ultrafast. Verified. Unbounded."
readmeQualityOk: true
url: "https://github.com/chrono-foundry/hya"
homepage: "http://chrono-foundry.github.io/hya/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [78, 20]
stars: 5
forks: 2
openIssues: 0
closedIssues: 20
watchers: 0
contributors: 11
recentReleases: 3
createdAt: "2026-06-20T20:46:35Z"
lastCommitAt: "2026-11-30T19:31:13Z"
lastReleaseAt: "2026-09-29T20:44:55Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 75
maintainers: ["chrono-yanweiye"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1275545214/4d5d7d1d-6931-4244-b6ca-7fb8ce5fd0a5"
---

---

**Hya** (`hya`) is an open-source, local-first multi-agent coding runtime written in Rust. Start from the minimal `hya-bare` three-primitive kernel or compose verified `.hyabundle` packages for multi-agent teams, durable workflows, LSP/formatting, and custom TUI panes — without changing a line of core code.

Bring any model provider you choose — Anthropic, OpenAI (including ChatGPT/Codex OAuth), Google Gemini, xAI Grok, OpenRouter, or local OpenAI-compatible servers like Ollama and vLLM. Out of the box, Hya also ships with an offline echo model (`hya/offline`) so you can launch and explore immediately without configuring keys.

---

## Quick Install

### Linux & macOS

```sh
curl -fsSL https://hya.ed-aisys.com/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"   # if ~/.local/bin is not already on PATH
hya                                    # Terminal TUI + browser WebUI at http://127.0.0.1:3250
```
