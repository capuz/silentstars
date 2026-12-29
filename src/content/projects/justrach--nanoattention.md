---
repo: "justrach/nanoattention"
name: "nanoattention"
description: "Native Zig and Metal inference for Flint with checked execution contracts"
readmeQualityOk: true
url: "https://github.com/justrach/nanoattention"
language: "Zig"
languages: ["Zig", "Metal"]
languagePcts: [44, 33]
stars: 364
forks: 29
openIssues: 1
closedIssues: 7
watchers: 2
contributors: 8
recentReleases: 10
createdAt: "2026-11-20T00:34:00Z"
lastCommitAt: "2026-12-29T17:03:03Z"
lastReleaseAt: "2026-12-02T08:03:15Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 97
undervaluedScore: 29
maintainers: ["justrach", "voiys", "lekt9"]
openGraphImageUrl: "https://opengraph.githubassets.com/4efe048b814bc3eb9bc95a9f41b906579b6e24da14bf8e73f333ec24e186cd82/justrach/nanoattention"
---

# nanoattention

nanoattention runs language, vision, and speech models locally on Apple Silicon through one Mac executable, `nano`. [Download the macOS CLI](https://github.com/justrach/nanoattention/releases/latest/download/nano-aarch64-macos.tar.gz), extract it into its own directory, and run `./nano --help`. The prebuilt CLI requires macOS 15 or later.

| Command | What you can run |
| --- | --- |
| `./nano run`, `./nano chat` | Chat with Nanbeige4.3-3B (`--draft` with DFlash2), Qwen4-35B-A3B (`--draft` with DFlash2), Liquid AI LFM3, or Thinking Machines Inkling 2 Mini. Qwen4 and Inkling also accept image prompts. LFM2.5 and supported Qwen checkpoints have token-level inference. |
| `./nano flint` | Generate tokens with Recursive Flint (1.0 and 1.1) or reuse its KV cache in a persistent session. |
