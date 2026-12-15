---
repo: "bfxh/trit"
name: "trit"
description: "Rust ternary inference foundation: three-valued logic K3/Ł3/B3, dual-rail bit-plane, CPU/GPU ternary kernels, 5 trit/byte packing, ternary training (STE/QAT), TT3/TTX asset format and .tri language server"
originalDescription: "Rust 三值推理底座：三值逻辑 K3/Ł3/B3、双导轨位平面、CPU/GPU 三值内核、5 trit/字节打包、三值训练（STE/QAT）、TT3/TTX 资产格式与 .tri 语言服务器"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/bfxh/trit"
language: "Rust"
languages: ["Rust"]
languagePcts: [66]
topics: ["cli", "kleene-logic", "lukasiewicz-logic", "rust", "ternary-logic", "three-valued-logic", "truth-table", "bochvar-logic", "balanced-ternary", "bdd"]
stars: 7
forks: 3
openIssues: 5
closedIssues: 168
watchers: 0
contributors: 5
recentReleases: 2
createdAt: "2026-10-21T15:40:41Z"
lastCommitAt: "2026-12-15T14:59:17Z"
lastReleaseAt: "2026-10-23T13:48:00Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 99
undervaluedScore: 65
maintainers: ["bfxh"]
openGraphImageUrl: "https://opengraph.githubassets.com/6dba49e600870cdf3fade10101f062a1190fdaf857176a814e9c919da5b0eb94/bfxh/trit"
discussionCount: 0
---

# trit —— Rust Ternary Inference Foundation (Three-Valued Logic · Ternary Weights · Balanced Ternary Experimental Layer)

**What it is**: An embeddable, testable (can turn red) ternary **inference foundation**. Three-valued logic is implemented once here, and production-chain projects consume it via git pin.
On binary machines, this crate turns the layer where `{-1,0,+1}` can actually be realized into a reusable Rust crate: three-valued logic (Kleene K3 / Łukasiewicz Ł3 / Bochvar B3), truth tables and exhaustive equivalence, dual-rail packing, CPU mask and tryte lookup-table kernels, GPU ternary kernels, bit-plane ALU, ternary weight training (STE/QAT), TT3/TTX asset container, `.tri` language server, WASM Playground, and the `trit` CLI.
