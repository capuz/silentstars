---
repo: "quicksilver-ai/quicksilver"
name: "quicksilver"
description: "Direct Apple Metal GPU compute runtime for Apple Silicon LLM inference — a zero-graph, static-arena MLX alternative in Zig"
readmeQualityOk: true
url: "https://github.com/quicksilver-ai/quicksilver"
language: "Zig"
languages: ["Zig", "Assembly"]
languagePcts: [62, 20]
stars: 8
forks: 1
openIssues: 81
closedIssues: 552
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-12-15T02:07:51Z"
lastCommitAt: "2026-12-26T20:25:29Z"
lastReleaseAt: "2026-12-16T13:09:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 97
undervaluedScore: 54
maintainers: ["davidtai"]
openGraphImageUrl: "https://opengraph.githubassets.com/fa36ef5877c5f225610b13d7c7e1991c2f4545004b492ce77accee48c8787220/quicksilver-ai/quicksilver"
---

# Quicksilver (`quicksilver-ai/quicksilver`)

Quicksilver is a multi-backend GPU compute runtime for large language model (LLM) inference, written in Zig, with a set of `quick*` packages for serving. It encodes GPU dispatches directly instead of building a lazy graph as MLX does. It also offers an optional, partial `mlx-c` compatible C ABI.

Start with the [roadmap](https://github.com/quicksilver-ai/quicksilver/blob/HEAD/docs/EPIC.md). [docs/ARCHITECTURE.md](https://github.com/quicksilver-ai/quicksilver/blob/HEAD/docs/ARCHITECTURE.md) describes the code on main: the runtime layers, the [backend status](https://github.com/quicksilver-ai/quicksilver/blob/HEAD/docs/ARCHITECTURE.md#backend-status), the C ABI, the packages and the build commands. [docs/ENVIRONMENT.md](https://github.com/quicksilver-ai/quicksilver/blob/HEAD/docs/ENVIRONMENT.md) lists the environment variables. [docs/DESIGN.md](https://github.com/quicksilver-ai/quicksilver/blob/HEAD/docs/DESIGN.md) records the original design of 2026-12-14 and its reasons; it does not describe main today.
