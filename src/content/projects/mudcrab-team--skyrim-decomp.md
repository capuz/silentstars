---
repo: "Mudcrab-Team/skyrim_decomp"
name: "skyrim_decomp"
description: "Evidence-based Skyrim SE engine research, source reconstruction experiments, and progress reporting"
readmeQualityOk: true
url: "https://github.com/Mudcrab-Team/skyrim_decomp"
homepage: "https://mudcrab-team.github.io/skyrim_decomp/"
language: "C++"
languages: ["C++"]
languagePcts: [79]
topics: ["ghidra", "research", "reverse-engineering", "skyrim"]
stars: 92
forks: 46
openIssues: 112
closedIssues: 1417
watchers: 0
contributors: 42
recentReleases: 0
createdAt: "2026-11-11T18:11:50Z"
lastCommitAt: "2026-12-21T14:43:02Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 98
undervaluedScore: 39
maintainers: ["awarebayes", "github-actions[bot]", "aivv73"]
openGraphImageUrl: "https://opengraph.githubassets.com/da8d34b0103165ad21e031f5db9d3fc072e276d6011648763b4f338dba760b1e/Mudcrab-Team/skyrim_decomp"
discussionCount: 1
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
