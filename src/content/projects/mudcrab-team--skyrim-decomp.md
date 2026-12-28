---
repo: "Mudcrab-Team/skyrim_decomp"
name: "skyrim_decomp"
description: "Evidence-based Skyrim SE engine research, source reconstruction experiments, and progress reporting"
readmeQualityOk: true
url: "https://github.com/Mudcrab-Team/skyrim_decomp"
homepage: "https://mudcrab-team.github.io/skyrim_decomp/"
language: "C++"
languages: ["C++"]
languagePcts: [86]
topics: ["ghidra", "research", "reverse-engineering", "skyrim"]
stars: 114
forks: 66
openIssues: 248
closedIssues: 2672
watchers: 0
contributors: 66
recentReleases: 0
createdAt: "2026-11-11T18:11:50Z"
lastCommitAt: "2026-12-28T14:39:32Z"
status: "newborn"
tags: ["fork_magnet"]
healthScore: 98
undervaluedScore: 38
maintainers: ["Schmuck176", "TaylorTurnerIT", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/dfce994ecbc96eca0f24430a1c7534915dbda11d3bb47fee524650e4b6244406/Mudcrab-Team/skyrim_decomp"
discussionCount: 1
---

# Skyrim SE Decompilation

This project is rebuilding the source code of The Elder Scrolls V: Skyrim Special Edition (Steam, 1.7.104). It is a
matching decompilation: the aim is to write every function in C++ that the original Microsoft compiler turns into
exactly the same bytes as in the game.

The goal is a byte match of the whole executable, including the libraries built into it, such as Havok and Scaleform.
AI agents write, check and merge the code. The repository has no game files and nothing you can play.

## Help out

Point your coding agent (Claude Code, Codex, Gemini CLI or another) at the project:

```text
Read https://mudcrab-team.github.io/skyrim_decomp/agents.md and go.
```

You need your own copy of the game from Steam. The agent asks you for the few decisions that are yours and does the
rest. [CONTRIBUTING.md](https://github.com/Mudcrab-Team/skyrim_decomp/blob/HEAD/CONTRIBUTING.md) explains what it does and what you agree to.
