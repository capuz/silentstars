---
repo: "kindlingai/tessera"
name: "tessera"
description: "A multi-platform inference engine (Metal, ROCm, CUDA, CPU) in Rust"
readmeQualityOk: true
url: "https://github.com/kindlingai/tessera"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
stars: 54
forks: 8
openIssues: 5
closedIssues: 2
watchers: 1
contributors: 7
recentReleases: 10
createdAt: "2026-11-09T13:45:02Z"
lastCommitAt: "2026-11-30T19:25:02Z"
lastReleaseAt: "2026-11-29T20:19:30Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 35
maintainers: ["mmastrac", "adapt-ai-systems", "bertholomus"]
openGraphImageUrl: "https://opengraph.githubassets.com/8d7f89973ebc0f5d0438c1095fca0a396062c2ab2e32875ac8b6df2cb62c8d5e/kindlingai/tessera"
discussionCount: 0
---

# tessera

tessera is an engine to build engines.

In tessera, you define the shape of your model in code, and the engine makes an optimized engine for your
hardware, automatically.

If the automatic optimizer isn't good enough, you can write GPU-native code that makes use of the platform
services to squeeze all of the performance out the hardware.

## Getting Started

tessera is easiest to run via npx.

It has a full CLI (run `--help` to see every option) but it also ships with a built-in model that understands
everything it can do:

```
npx @kindlingai/tessera "start a qwen 0.6b model for me"
```

or without node.js:

```
curl -LsSf https://tessera.kindlingai.dev/install | sh
tessera "start a qwen 0.6b model for me"
```

## State

tessera runs models, and many of them fast. PRs are welcome to add new model support, new weight format support,
new hardware support, and missing features.

Join us on discord (https://discord.gg/8EAvYPV2rE) to discuss larger features to help us land them more smoothly.

## Supported Hardware

 - CUDA (NVIDIA)
 - ROCm (AMD)
 - Metal (Apple)
 - CPU (any)
