---
repo: "kotuke/lumilo"
name: "lumilo"
description: "Menu-bar panel for local LLM engines on macOS: run Splash or llama.cpp, watch memory and speed, get models from Hugging Face"
readmeQualityOk: true
url: "https://github.com/kotuke/lumilo"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["apple-silicon", "coding-agents", "go", "hugging-face", "llama-cpp", "llm", "local-llm", "macos", "menu-bar", "mlx"]
stars: 11
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-10-28T18:17:02Z"
lastCommitAt: "2026-12-14T19:49:09Z"
lastReleaseAt: "2026-10-31T18:23:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 76
undervaluedScore: 34
maintainers: ["kotuke"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1437466288/42707ec3-8dd8-420a-9fc9-a5d15d2dff42"
---

# Lumilo

**A menu-bar panel for the LLM engines on your Mac.**<br>
Start the server, watch memory and speed, get models from Hugging Face,
and point coding agents at it, without a terminal.

Lumilo runs [Splash](https://github.com/incoai/splash) or
[llama.cpp](https://github.com/ggml-org/llama.cpp) (`llama-server`) for you.
It starts and stops the server, shows its state, memory and generation
speed, downloads and deletes models, launches coding agents against it, and
installs or updates the engine. One engine runs at a time; you choose it in
Settings. Engines are pluggable; [mlx-serve](https://github.com/ddalcu/mlx-serve) and
[oMLX](https://github.com/jundot/omlx) are planned.

```bash
brew install --cask kotuke/tap/lumilo
```

> **Unofficial.** Lumilo is an independent project. It is not affiliated with,
> endorsed by, or supported by the authors of Splash or any other engine it
> controls. Engine names and logos belong to their owners.
