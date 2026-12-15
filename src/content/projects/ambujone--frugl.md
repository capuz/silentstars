---
repo: "ambujone/frugl"
name: "frugl"
description: "Train your own AI model on your laptop. Show a small open model some example chats and it learns to answer your way. No cloud GPU and no API key. Your data stays on your machine. An open-source language and compiler for LLMs on Mac, Linux and NVIDIA GPUs."
readmeQualityOk: true
url: "https://github.com/ambujone/frugl"
homepage: "https://ambujone.github.io/frugl/"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["compiler", "deep-learning", "from-scratch", "llm", "machine-learning", "rust", "transformer", "webassembly", "programming-language", "llama"]
stars: 12
forks: 2
openIssues: 5
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-04T04:19:06Z"
lastCommitAt: "2026-12-15T17:00:58Z"
lastReleaseAt: "2026-12-12T03:01:00Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 80
undervaluedScore: 47
maintainers: ["ambujone"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1483011569/fd82b37f-143b-463e-a920-fec43ef519ab"
discussionCount: 0
---

# <img src="https://raw.githubusercontent.com/ambujone/frugl/HEAD/docs/favicon.svg" height="48" align="absmiddle" alt=""> frugl

### Train your own AI model on your laptop

Show a small open model some example chats and it learns to answer your way. You
need no cloud GPU and no API key. Your data stays on your machine.

```
brew install ambujone/tap/frugl
```

**"Where should I go on holiday?"**

| Before | After 48 seconds of training on a MacBook Air |
|---|---|
| "Where to go on holiday can vary greatly depending on your preferences, budget, and interests. ..." | **"Arr, choose a port on the open sea, or a small island on the mainland."** |

**[Make this model in 5 minutes](#try-it-in-5-minutes)** or
**[check if your model fits](https://ambujone.github.io/frugl/)** in your browser.

**Big models need a lot of memory to train. frugl makes them fit.** It cut this
training step from 15.40 GiB to 8.25 GiB and then ran it on a laptop with no fan:
