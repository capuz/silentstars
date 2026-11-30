---
repo: "arxhr007/lxask"
name: "lxask"
description: "Offline Linux command assistant: a 1.5B model on your machine (About 1 GB disk, 1 GB RAM, no GPU, ~2 s per answer) that checks every command against the man pages and tldr. No cloud, no API key. Rust + llama.cpp. Optional offline cybersecurity assistant (lxask sec) with a curated 177-tool catalogue: recon, web, AD, wireless, forensics, reversing"
readmeQualityOk: true
url: "https://github.com/arxhr007/lxask"
homepage: "https://arxhr007.github.io/lxask/"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [52, 44]
topics: ["ai", "cli", "linux", "llm", "llm-agent", "local-llm", "lora", "reinforcement-learning", "rust", "shell"]
stars: 259
forks: 17
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-10-24T22:40:34Z"
lastCommitAt: "2026-11-30T14:15:09Z"
lastReleaseAt: "2026-11-23T18:53:17Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 33
maintainers: ["arxhr007", "dependabot[bot]", "devin-ai-integration[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/962f1c5eb6f3aa90d04173a08ec378204a948c4934729689c663b8710baf161e/arxhr007/lxask"
---

A Linux command assistant that runs on your own machine:<br>
  no Ollama, no Docker, no root, no API key, no cloud, no account.

```
$ lxask "show disk usage of each folder here, biggest first"
$ du -h --max-depth=1 . | sort -hr
```

- 🔒 **Private and offline.** Everything runs locally on your CPU. Nothing you ask leaves your machine.
- ⚡ **Small and fast.** About 1 GB, no GPU needed; a few seconds per answer once loaded (the installer offers to keep it loaded).
- ✅ **Checks its own work.** Commands are checked against the man pages and tldr and parsed for shell syntax, then — where there is enough to go wrong — looked at once more against the docs they were written from. The checks flag undocumented parts and known mistakes; passing them does not prove a command will work or do what you meant ([what it can't tell you](https://github.com/arxhr007/lxask/blob/HEAD/docs/how-it-works.md#what-the-check-cannot-tell-you)).
- ⌨️ **Right on your prompt.** Type what you want, press **Ctrl+G**, and the line becomes the command.
- 💾 **Runs on very little RAM.** About 1.3 GB at its peak, measured while answering questions.
