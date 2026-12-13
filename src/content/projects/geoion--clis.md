---
repo: "Geoion/clis"
name: "clis"
description: "AI-Powered Terminal Assistant - Open-source alternative to Claude Code Skills with cost savings. Supports DeepSeek/Qwen/Ollama & offline mode"
readmeQualityOk: true
url: "https://github.com/Geoion/clis"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-assistant", "ai-powered", "automation", "cli-tool", "command-line", "cost-effective", "deepseek", "developer-tools", "devops", "docker-tools"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-01-09T03:20:39Z"
lastCommitAt: "2026-12-13T18:10:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 65
maintainers: ["Geoion"]
openGraphImageUrl: "https://opengraph.githubassets.com/dfc69da4a26892d1953cee9a6019cd49d9970f7b8b298a15e44d8a9c4760f786/Geoion/clis"
---

# CLIS

Local coding agent for Ollama, Strata, and Unsloth.

Cloud APIs stay with Pi and Oh My Pi. CLIS talks only to a local model on this machine.

`clis` opens a Textual TUI. `clis -p "query"` runs one headless turn for scripts. `--resume` and `--continue` reopen a session. Git and Docker are markdown skills; the model runs them with a shell command.

---

## Install

Homebrew:

```bash
brew install geoion/tap/clis
clis update
```

The formula is [`clis`](https://github.com/Geoion/homebrew-tap) in the `geoion/tap` tap. `clis update` taps that repo, runs `brew update`, then `brew upgrade geoion/tap/clis`. If the formula is missing, it runs `brew install geoion/tap/clis`. Set `CLIS_BREW_FORMULA` when the token is different.

A git checkout uses the debug installer. It creates `.venv`, runs `pip install -e ".[dev]"`, then builds the native extension. Rust (`cargo`) is required for that build. Without `cargo`, the script exits after the editable install.

```bash
git clone https://github.com/Geoion/clis.git
cd clis
scripts/dev-install.sh
.venv/bin/clis
```
