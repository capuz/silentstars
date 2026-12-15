---
repo: "chrono-foundry/hya"
name: "hya"
description: "Ultrafast. Verified. Unbounded."
readmeQualityOk: true
url: "https://github.com/chrono-foundry/hya"
homepage: "https://hyagent.ai/"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
stars: 12
forks: 5
openIssues: 53
closedIssues: 180
watchers: 0
contributors: 13
recentReleases: 3
createdAt: "2026-06-20T20:46:35Z"
lastCommitAt: "2026-12-15T23:04:26Z"
lastReleaseAt: "2026-09-29T20:44:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 62
maintainers: ["chrono-yanweiye"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1275545214/f27fd1c4-e505-4f4e-a6da-a71337dab7fc"
---

---

**Hya** (`hya`) is an open-source, local-first multi-agent coding runtime written in Rust. Start from the minimal `hya-bare` three-primitive kernel or compose verified `.hyabundle` packages for multi-agent teams, durable workflows, LSP/formatting, and custom TUI panes — without changing a line of core code.

Bring any model provider you choose — Anthropic, OpenAI (including ChatGPT/Codex OAuth), Google Gemini, xAI Grok, OpenRouter, or local OpenAI-compatible servers like Ollama and vLLM. Out of the box, Hya also ships with an offline echo model (`hya/offline`) so you can launch and explore immediately without configuring keys.

---

## Quick Install

### Linux & macOS

```sh
curl -fsSL https://get.hyagent.ai/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"   # if ~/.local/bin is not already on PATH
hya                                    # Terminal TUI + browser WebUI at http://127.0.0.1:3250
```

If you cannot reach `get.hyagent.ai`, run the same installer from GitHub Pages instead:

```sh
curl -fsSL https://chrono-foundry.github.io/hya/install.sh | sh
```
