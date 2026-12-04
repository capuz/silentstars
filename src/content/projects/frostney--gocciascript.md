---
repo: "frostney/GocciaScript"
name: "GocciaScript"
description: "An ECMAScript engine for embedding, with sensible defaults that are easy to customize: host-set capabilities and limits, a Vitest-compatible test runner, test262 on every pull request."
readmeQualityOk: true
url: "https://github.com/frostney/GocciaScript"
homepage: "https://gocciascript.dev"
language: "Pascal"
languages: ["Pascal", "JavaScript"]
languagePcts: [48, 30]
topics: ["ecmascript", "interpreter", "javascript", "pascal", "freepascal", "fpc", "object-pascal", "jsx", "typescript", "runtime"]
stars: 21
forks: 6
openIssues: 108
closedIssues: 906
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-05-25T20:21:09Z"
lastCommitAt: "2026-12-04T20:25:59Z"
lastReleaseAt: "2026-04-29T22:18:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 69
maintainers: ["frostney", "github-actions[bot]", "frostney-skill-refresh[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/19fc85ce6b67f613210d4fa034b54e4cb58ca3ec8412db51312c17d350fc5fb4/frostney/GocciaScript"
---

# GocciaScript

A drop of JavaScript, built for embedding.

GocciaScript is an ECMAScript engine for embedding, with sensible defaults that
are easy to customize. An application embeds it to add scripting: the host
chooses the runtime surface, grants the capabilities a script may use, and
bounds a run by time, instructions and a memory budget. The budget bounds the
collected heap, not resident memory, so a hard ceiling also needs an
operating-system limit
([Garbage Collector](https://github.com/frostney/GocciaScript/blob/HEAD/docs/garbage-collector.md#gated-growth-points)). Beyond the files of its own
project's static module graph, a script reaches no filesystem, network or
process unless the host grants it
([permissions](https://github.com/frostney/GocciaScript/blob/HEAD/docs/permissions.md), [capability audit events](https://github.com/frostney/GocciaScript/blob/HEAD/docs/capability-audit.md)),
and a run can be made deterministic, with a fixed clock and seeded randomness.
Today the host is a FreePascal application; see
[Embedding the Engine](https://github.com/frostney/GocciaScript/blob/HEAD/docs/embedding.md).
