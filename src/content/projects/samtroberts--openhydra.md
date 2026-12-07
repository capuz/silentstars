---
repo: "samtroberts/openhydra"
name: "openhydra"
description: "BitTorrent for LLMs — peer-to-peer distributed inference"
readmeQualityOk: true
url: "https://github.com/samtroberts/openhydra"
homepage: "https://openhydra.co"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-14T09:21:14Z"
lastCommitAt: "2026-12-07T12:33:45Z"
lastReleaseAt: "2026-08-07T19:56:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 60
maintainers: ["samtroberts"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1181536956/e51555ad-4aed-447f-8309-8709c7d5fee8"
discussionCount: 0
---

- **Bring your own engine.** Ollama, LM Studio, llama.cpp, vLLM, SGLang, Exo or ComfyUI. OpenHydra
  doesn't run models itself; it shares the ones your engine already serves.
- **One local endpoint.** OpenAI and Anthropic APIs on `http://127.0.0.1:16527`, wired into
  Claude Code, OpenCode, Hermes and Pi by one command.
- **Checked, not trusted.** Co-signed receipts, audits, token recounts and optional log-prob
  checks, and private to your own machines when you want. [What is and isn't checked](#trust-and-its-limits).

## Quick start

**The app.** Download it from [openhydra.co/downloads](https://openhydra.co/downloads) or the
[latest release](https://github.com/samtroberts/openhydra/releases/latest): `.dmg` (macOS,
Apple Silicon), `.msi` (Windows x64), `.AppImage` / `.deb` / `.rpm` (Linux x86-64).

**The command line** (macOS Apple Silicon, Linux x86-64 and Linux arm64):

```bash
curl -fsSL https://openhydra.co/install.sh | sh
```

On Windows, download `openhydra-agent-x86_64-pc-windows-msvc.exe` from the latest release instead.
