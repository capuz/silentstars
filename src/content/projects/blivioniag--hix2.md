---
repo: "BlivionIaG/hix2"
name: "hix2"
description: "Zero-ROCm bare-metal Zig 0.17.1 LLM/VLM inference engine for AMD RDNA1/2/3"
readmeQualityOk: true
url: "https://github.com/BlivionIaG/hix2"
language: "Zig"
languages: ["Zig"]
languagePcts: [70]
stars: 12
forks: 5
openIssues: 13
closedIssues: 4
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-12-03T15:28:22Z"
lastCommitAt: "2026-12-29T17:07:50Z"
lastReleaseAt: "2026-12-28T19:47:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 84
undervaluedScore: 51
maintainers: ["BlivionIaG", "7mxy"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6ca8d8af3ff1a4d6ddc4bc7904044e9cebc3b24e139dca3b15ead919addbd97/BlivionIaG/hix2"
---

# hix2

Bare-metal Zig 0.17.1 inference engine for AMD RDNA1/2/3 GPUs (`gfx1011`, `gfx1030`, `gfx1100`), Apple Silicon Metal 4 / NAX (`hix2-kir-metal`), and CPU SIMD (`AVX-512` / `AVX2` / `NEON`), with no ROCm runtime required on Linux.
Serves text, vision, video, audio, speech, context-pruning, and decision models over OpenAI, Anthropic, Spotlight (`/v1/spotlight`), and System One Decision (`/v1/decisions`, `/v1/systemone`, `/alpha/decisions`) HTTP/SSE APIs with OMP (`19.8.12`) and FreeHand compatibility.
