---
repo: "quicksilver-ai/quicksilver"
name: "quicksilver"
description: "Direct Apple Metal GPU compute runtime for Apple Silicon LLM inference — a zero-graph, static-arena MLX alternative in Zig"
readmeQualityOk: true
url: "https://github.com/quicksilver-ai/quicksilver"
language: "Zig"
languages: ["Zig"]
languagePcts: [69]
stars: 7
forks: 1
openIssues: 208
closedIssues: 50
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-12-15T02:07:51Z"
lastCommitAt: "2026-12-18T15:06:40Z"
lastReleaseAt: "2026-12-16T13:09:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 80
undervaluedScore: 45
maintainers: ["davidtai"]
openGraphImageUrl: "https://opengraph.githubassets.com/aaf96f5bb98d9e92e9ddab961805aa2707eba30f4554edd3bbf4f7c2ad611e9e/quicksilver-ai/quicksilver"
---

# Quicksilver (`quicksilver-ai/quicksilver`)

Quicksilver is a standalone multi-backend Zig GPU compute runtime and modular `quick*` large language model (LLM) serving ecosystem. It replaces MLX with direct native GPU backends, zero graph overhead, strict math parity, and an optional partial `mlx-c` Application Binary Interface (ABI).

Start with the [Metal, Quickpack and Lean epics](https://github.com/quicksilver-ai/quicksilver/blob/HEAD/docs/EPIC.md). Run the compiler-backed verification gate through [QuickProof](https://github.com/quicksilver-ai/quicksilver/blob/HEAD/packages/quickproof/README.md). Read the full architecture and ABI guide in [docs/ARCHITECTURE.md](https://github.com/quicksilver-ai/quicksilver/blob/HEAD/docs/ARCHITECTURE.md). See [docs/DESIGN.md](https://github.com/quicksilver-ai/quicksilver/blob/HEAD/docs/DESIGN.md) for design background and target baselines.

See [NEON’s Qwen4 port](https://github.com/quicksilver-ai/quicksilver/blob/HEAD/docs/QWEN4-PORT.md) for the architecture diagram, execution paths and Metal-only fallback policy.
