---
repo: "ambujone/frugl"
name: "frugl"
description: "A programming language and compiler for building LLMs. Fine-tune every weight of a 1B LLM on a 16 GB MacBook Air or train a small model on your team's private data and your own tests. frugl plans the training step's memory before it runs and emits C, Metal or CUDA."
readmeQualityOk: true
url: "https://github.com/ambujone/frugl"
homepage: "https://ambujone.github.io/frugl/"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["autodiff", "codegen", "compiler", "deep-learning", "from-scratch", "gpt", "llm", "machine-learning", "rust", "tiny-llm"]
stars: 10
forks: 2
openIssues: 5
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-04T04:19:06Z"
lastCommitAt: "2026-12-15T09:44:18Z"
lastReleaseAt: "2026-12-12T03:01:00Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 80
undervaluedScore: 49
maintainers: ["ambujone"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1483011569/43023d55-a53a-404f-9d5b-4c1b9904110d"
discussionCount: 0
---

# <img src="https://raw.githubusercontent.com/ambujone/frugl/HEAD/docs/favicon.svg" height="48" align="absmiddle" alt=""> frugl

frugl is a programming language and compiler for building LLMs. It compiles
the whole model and its training program, so it plans the memory a training
step needs before the run starts. It also generates the step's GPU kernels for
Metal and CUDA itself.

### Train a small model on your own machine with your private data and check it with real tools

**For teams:** frugl can train a small model for your team's task on hardware
you own and score it with your own tests or tools. Early pilots are free
([details](#for-teams)).

If a training step does not fit your memory limit, frugl refuses before it
runs and names the line that would make it fit ([demo](#will-training-fit)).
