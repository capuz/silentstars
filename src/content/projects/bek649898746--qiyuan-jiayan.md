---
repo: "bek649898746/qiyuan-jiayan"
name: "qiyuan-jiayan"
description: "Jiayan (甲言) — a self-hosting Chinese-native C compiler. Chinese keywords and diagnostics; zero dependencies; dual-platform bootstrap (x86-64 PE + Linux ELF, each with its own byte-identical fixpoint); all toolchain components in-house (compiler / assembler / linker / driver); AI-friendly (JSON diagnostics + code knowledge graph). Chinese-native self-bootstrapping compiler · self-bootstraps 48,000 lines of Chinese source · byte-for-byte comparison against 13 real-world corpora"
originalDescription: "Jiayan (甲言) — self-hosting Chinese-native C compiler. Chinese keywords & diagnostics; zero deps; dual-platform bootstrap (x86-64 PE + Linux ELF, each with its own byte-identical fixpoint); toolchain all in-house (compiler / assembler / linker / driver); AI-friendly (JSON diagnostics + code knowledge graph). 中文原生自举编译器 · 自举 4.8 万行中文源码 · 13 套真实语料逐字节比对"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/bek649898746/qiyuan-jiayan"
homepage: "https://www.scidb.cn/detail?dataSetId=84765dbfd10040359fecba17dd1ff3c5"
language: "C"
languages: ["C", "Python"]
languagePcts: [70, 22]
topics: ["assembler", "c-compiler", "chinese-programming-language", "compiler", "education", "linker", "programming-language", "self-hosting", "x86-64", "bootstrapping"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-08-04T09:21:28Z"
lastCommitAt: "2026-12-18T22:22:56Z"
lastReleaseAt: "2026-12-17T12:25:58Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 54
maintainers: ["bek649898746", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b6d60d4e84a1f0a17207be07adac381f372294900370a2badc8a4a8037ee711/bek649898746/qiyuan-jiayan"
discussionCount: 0
---

# 启元 · 甲言

> **English?** → [`README.en.md`](https://github.com/bek649898746/qiyuan-jiayan/blob/HEAD/README.en.md) — 99% English, written for non-Chinese readers and AI agents.

> **Every image below is a measured run from the current compiler**, not a claim and not a mockup — each one comes with runnable source code.

`整 甲 = 1;` and `int 甲 = 1;` are the same thing — both forms can be mixed in the same file.
The entire compiler, **about 54,500 lines**, is written in 甲言 itself; **it compiles itself twice, and the two hashes must match.**
**Both Windows and Linux can self-bootstrap** — the same source converges to a fixpoint on each platform (the two differ, which is expected: the target formats and ABIs differ).
**All four toolchain components are in-house**: `qcc_zh` (compiler) + `asm_zh` (Chinese assembler) + `jyld` (COFF linker) + `jycc` (compile driver) — from source to `.exe`, with no external assembler or linker.

---
