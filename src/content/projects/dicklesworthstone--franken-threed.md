---
repo: "Dicklesworthstone/franken_threed"
name: "franken_threed"
description: "Three.js-compatible app specializer on a Rust/Wasm and WebGPU core: compiles ordinary Three.js apps into specialized update kernels, packed GPU state, and persistent render schedules, with full r186 compatibility."
readmeQualityOk: true
url: "https://github.com/Dicklesworthstone/franken_threed"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [82]
topics: ["3d-graphics", "ahead-of-time-compilation", "browser", "compiler", "computer-graphics", "gpu", "gpu-computing", "javascript", "optimizing-compiler", "performance"]
stars: 13
forks: 1
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-09T15:41:03Z"
lastCommitAt: "2026-12-18T22:16:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 34
maintainers: ["Dicklesworthstone"]
openGraphImageUrl: "https://opengraph.githubassets.com/a19397c8b91f37fe0fd6e354b45a975bf26ecc0bd33816a4d262495411fed1f9/Dicklesworthstone/franken_threed"
---

# FrankenThreeD

**FrankenThreeD is a Three.js-compatible application specializer with a Rust/Wasm
and WebGPU execution core.**

You give it an ordinary Three.js project. It gives you back a full-compatibility
application package — a self-contained HTML file when the code and resource graph
closes, or a normal networked/module build when it does not — in which the
expensive, provably-closed parts of the frame loop have been compiled into
specialized Rust kernels, packed GPU state, and a persistent render schedule.

Existing authoring knowledge stays useful. You keep writing Three.js.

---
