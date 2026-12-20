---
repo: "NeonMedusa/SkyNet"
name: "SkyNet"
description: "A fast, lightweight TUI coding agent — a single static binary, no runtime"
originalDescription: "A fast, lightweight TUI coding agent — a single static binary, no runtime"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/NeonMedusa/SkyNet"
language: "Zig"
languages: ["Zig"]
languagePcts: [99]
topics: ["agent", "ai", "ai-agent", "cli", "coding-agent", "llm", "terminal", "tui", "vibe-coding", "zig"]
stars: 14
forks: 3
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 8
createdAt: "2026-09-18T07:40:06Z"
lastCommitAt: "2026-12-20T14:50:42Z"
lastReleaseAt: "2026-10-03T18:07:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 75
undervaluedScore: 41
maintainers: ["NeonMedusa"]
openGraphImageUrl: "https://opengraph.githubassets.com/4986b6457f3c59e8faf81593fc05c4f0260a605b86f0ef5ea5e53fdd8515f93f/NeonMedusa/SkyNet"
---

# SkyNet

A TUI AI coding assistant written in Zig 0.17, modeled after pi, providing 9 tools (read / write / edit / bash / grep / find / ls / cd / webfetch): streaming conversations, thinking blocks, SQLite persistence, folded tool output, context compaction, and prompt cache affinity.
The CLI and TUI share the same agent logic.

**A native program: a single static binary with no runtime required** — a ReleaseFast build is about **4 MB**, average memory usage stays under **30 MB**, and startup is so fast it's **nearly imperceptible**.

Day-to-day testing is done on Windows. **Linux has been adapted and tested** (Arch WSL2: TUI, all tools, clipboard, per-request proxy enablement, and certificate handling all verified), and native Linux desktop is expected to behave the same. macOS is untested. PRs are welcome, especially AI-written code — this project was itself written by AI, and I will also review PRs with AI.
