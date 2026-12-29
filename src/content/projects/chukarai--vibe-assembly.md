---
repo: "ChukarAI/Vibe_Assembly"
name: "Vibe_Assembly"
description: "Vibe Assembly - pure-Rust multi-agent coding harness. Human desktop GUI + CLI and an MCP-first agent binary other agents can drive, one shared version. Hash-anchored patches, check+test gate, recovery stack, structured stop reasons, runs diff, doctor probe. Vibe Router + Vibe Local zero-cost inference."
readmeQualityOk: true
url: "https://github.com/ChukarAI/Vibe_Assembly"
homepage: "https://github.com/ChukarAI/Vibe_Assembly/releases/tag/v2.8.0"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["ai", "free-ai", "multi-agent", "vibe-coding", "agentic-coding", "ai-agents", "cli", "code-generation", "coding-agent", "developer-tools"]
stars: 13
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-07-20T03:02:39Z"
lastCommitAt: "2026-12-29T17:03:43Z"
lastReleaseAt: "2026-11-26T08:46:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 55
maintainers: ["WYSTAF"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1306165365/ebcc812f-e839-4497-96b0-8171e746a1a8"
discussionCount: 1
---

# Vibe Assembly

**v2.9.0 is the current release.** `main` is ahead of it: the 3.0.0
surface work (desktop Chat mode beta, sync bundle beta, ARM64 assets)
is unreleased, so a downloaded v2.9.0 binary will not have everything
this README describes on `main`; where that matters below, it is said
plainly. Draft notes: [`.ai/release-notes-v3.0.0.md`](https://github.com/ChukarAI/Vibe_Assembly/blob/HEAD/.ai/release-notes-v3.0.0.md).

Vibe Assembly lets a strong agent (the Boss) direct cheap or free coder
models through a deterministic, hash-anchored harness, so large projects
do not exhaust one chat context. Roles communicate through a regulated
`.ai/` contract in your repository. Pure Rust, no Node/browser runtime,
no telemetry. Measured honestly: it loses on small tasks, is about
break-even to losing on single-crate medium tasks, and wins on large
whole-repo tasks (table under "The solution").
