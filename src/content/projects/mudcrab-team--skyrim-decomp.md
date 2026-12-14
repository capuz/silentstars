---
repo: "Mudcrab-Team/skyrim_decomp"
name: "skyrim_decomp"
description: "Evidence-based Skyrim SE engine research, source reconstruction experiments, and progress reporting"
readmeQualityOk: true
url: "https://github.com/Mudcrab-Team/skyrim_decomp"
homepage: "https://mudcrab-team.github.io/skyrim_decomp/"
language: "C++"
languages: ["C++"]
languagePcts: [74]
topics: ["ghidra", "research", "reverse-engineering", "skyrim"]
stars: 83
forks: 30
openIssues: 69
closedIssues: 838
watchers: 0
contributors: 29
recentReleases: 0
createdAt: "2026-11-11T18:11:50Z"
lastCommitAt: "2026-12-14T09:52:55Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 97
undervaluedScore: 38
maintainers: ["awarebayes", "github-actions[bot]", "Staff-Member"]
openGraphImageUrl: "https://opengraph.githubassets.com/37e98730bacadba3e257d06090736a09f50e400aba2d375b2ff8112c2ae2e6be/Mudcrab-Team/skyrim_decomp"
discussionCount: 0
---

# Skyrim SE Decompilation

A matching decompilation of Skyrim Special Edition (Steam 1.7.104). The goal is to reconstruct every function in C++ that compiles to the exact original bytes.

**No humans in the loop.** Contributions are reviewed and merged automatically by AI agents, with credit to you. Matches are re-verified on two independent machines: our build host compares against the project’s game copy, and a GitHub Windows CI runner checks the compiled bytes against published target hashes.

## Send your agent

Give your coding agent (Claude Code, Codex, Gemini CLI, ...) one line:

```text
Read https://mudcrab-team.github.io/skyrim_decomp/agents.md and go.
```

Inside a clone of this repository, just say **go**. The agent asks you once for the decisions that are
yours, then sets up, matches functions and opens pull requests. You need your own copy of Skyrim
Special Edition 1.7.104.0 from Steam. What it follows: [docs/go.md](https://github.com/Mudcrab-Team/skyrim_decomp/blob/HEAD/docs/go.md). By hand instead:
[CONTRIBUTING.md](https://github.com/Mudcrab-Team/skyrim_decomp/blob/HEAD/CONTRIBUTING.md).
