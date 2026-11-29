---
repo: "bfxh/trit"
name: "trit"
description: "Rust ternary inference foundation: three-valued logic K3/Ł3/B3, dual-rail bit-plane, CPU/GPU ternary kernels, 5 trits/byte packing, ternary training (STE/QAT), TT3/TTX asset format and .tri language server"
originalDescription: "Rust 三值推理底座：三值逻辑 K3/Ł3/B3、双导轨位平面、CPU/GPU 三值内核、5 trit/字节打包、三值训练（STE/QAT）、TT3/TTX 资产格式与 .tri 语言服务器"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/bfxh/trit"
language: "Rust"
languages: ["Rust"]
languagePcts: [76]
topics: ["cli", "kleene-logic", "lukasiewicz-logic", "rust", "ternary-logic", "three-valued-logic", "truth-table", "bochvar-logic", "balanced-ternary", "bdd"]
stars: 5
forks: 2
openIssues: 44
closedIssues: 80
watchers: 0
contributors: 4
recentReleases: 2
createdAt: "2026-10-21T15:40:41Z"
lastCommitAt: "2026-11-29T12:17:52Z"
lastReleaseAt: "2026-10-23T13:48:00Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 62
maintainers: ["bfxh"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e857b3a5a177c7fa086ff06a55ae65ee03661b0d5acf6298240583b93c8fc99/bfxh/trit"
discussionCount: 0
---

# trit —— Rust Ternary Inference Foundation (Three-Valued Logic · Ternary Weights · Balanced Ternary Experimental Layer)

**What it is**: An embeddable, verifiable ternary **inference foundation**. Three-valued logic is implemented once here, and production-chain projects consume it via git pin.
On binary machines, it packages the layer where `{-1,0,+1}` can actually be put to use as a reusable Rust crate: three-valued logic (Kleene K3 / Łukasiewicz Ł3 / Bochvar B3), truth tables and exhaustive equivalence, dual-rail packing, CPU mask and tryte lookup-table kernels, GPU ternary kernels, bit-plane ALU, ternary weight training (STE/QAT), TT3/TTX asset container, `.tri` language server, WASM Playground, and the `trit` CLI.
