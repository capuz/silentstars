---
repo: "tcsenpai/ringzero"
name: "ringzero"
description: "Experimental OS with a language model and an embedding model running in ring 0 as part of the kernel: Rust no_std, assembly inference engine (llm.asm), Qwen3.5 + Qwen3-Embedding"
readmeQualityOk: true
url: "https://github.com/tcsenpai/ringzero"
homepage: "https://tcsenpai.github.io/ringzero-site/"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [44, 36]
topics: ["ai-agent", "assembly", "bare-metal", "embeddings", "kernel", "llm", "operating-system", "qwen", "rust"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 3
createdAt: "2026-11-26T15:30:18Z"
lastCommitAt: "2026-12-01T11:58:54Z"
lastReleaseAt: "2026-12-01T06:31:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 53
maintainers: ["tcsenpai"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1473344723/f1136ae9-94b5-4bef-bfac-243fdb00f939"
discussionCount: 0
---

ringzero boots on bare x86-64 (no Linux underneath) and runs two models in ring 0, next to the scheduler
and the drivers, on one shared inference engine:

- a **language model** (Qwen3.5) that you talk to at the shell: it answers, reads and writes your files and
  runs programs;
- an **embedding model** (Qwen3-Embedding-0.6B) that gives the system a semantic memory: it indexes your
  notes, your files and your past conversations, so the OS can find things by meaning, not by file name.

Together they make an OS that understands what you ask and remembers you across reboots. It is an
experiment: the question is what an OS looks like when the models are not apps on top of it, but parts of it.

```
ringzero[main]> count the lines of /demo/stats.py with wc
[tool] run_wasm(path=wc, args=-l /demo/stats.py)
[tool] -> 24 /demo/stats.py
[exit 0]
```
