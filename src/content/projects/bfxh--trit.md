---
repo: "bfxh/trit"
name: "trit"
description: "Rust three-valued inference foundation: three-valued logic K3/Ł3/B3, dual-rail bit-planes, CPU/GPU three-valued kernels, 5 trits-per-byte packing, three-valued training (STE/QAT), TT3/TTX asset format, and the .tri language server"
originalDescription: "Rust 三值推理底座：三值逻辑 K3/Ł3/B3、双导轨位平面、CPU/GPU 三值内核、5 trit/字节打包、三值训练（STE/QAT）、TT3/TTX 资产格式与 .tri 语言服务器"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/bfxh/trit"
language: "Rust"
languages: ["Rust"]
languagePcts: [62]
topics: ["cli", "kleene-logic", "lukasiewicz-logic", "rust", "ternary-logic", "three-valued-logic", "truth-table", "bochvar-logic", "balanced-ternary", "bdd"]
stars: 7
forks: 3
openIssues: 0
closedIssues: 171
watchers: 0
contributors: 5
recentReleases: 2
createdAt: "2026-10-21T15:40:41Z"
lastCommitAt: "2026-12-26T20:35:03Z"
lastReleaseAt: "2026-10-23T13:48:00Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 65
maintainers: ["bfxh"]
openGraphImageUrl: "https://opengraph.githubassets.com/d45646306cc6bd868531335fa7a0b457eeaca1dd1fd66b98e598ee1031f8fa1e/bfxh/trit"
discussionCount: 0
---

# trit —— Rust Three-Valued Inference Foundation (Three-Valued Logic · Three-Valued Weights · Balanced Ternary Experimental Layer)

**What it is**: An embeddable, testable three-valued **inference foundation**. Three-valued logic is implemented once here, and production-chain projects consume it via git pin.
On binary machines, it packages the layer where `{-1,0,+1}` can actually be realized as reusable Rust crates: three-valued logic (Kleene K3 / Łukasiewicz Ł3 / Bochvar B3), truth tables and exhaustive equivalence, dual-rail packing, CPU mask and tryte lookup-table kernels, GPU three-valued kernels, a bit-plane ALU, three-valued weight training (STE/QAT), the TT3/TTX asset container, the `.tri` language server, a WASM Playground, and the `trit` CLI.
