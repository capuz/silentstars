---
repo: "hffgzktbcc-blip/ounce-core"
name: "ounce-core"
description: "Ounce-Core runs supported ARM64 programs on three CPU engines, compares their outputs with real-hardware references, and helps developers find bugs."
readmeQualityOk: true
url: "https://github.com/hffgzktbcc-blip/ounce-core"
homepage: "https://hffgzktbcc-blip.github.io/ounce-core/"
language: "Rust"
languages: ["Rust"]
languagePcts: [73]
topics: ["aarch64", "arm64", "differential-testing", "jit", "neon", "rust", "verification", "fuzzing", "testing", "elf"]
stars: 203
forks: 21
openIssues: 12
closedIssues: 73
watchers: 2
contributors: 8
recentReleases: 10
createdAt: "2026-10-24T19:32:45Z"
lastCommitAt: "2026-11-29T12:26:20Z"
lastReleaseAt: "2026-11-12T19:23:28Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 97
undervaluedScore: 34
maintainers: ["hffgzktbcc-blip", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1432527622/5345cb5e-69b1-4ec4-b6b9-6a796731a879"
discussionCount: 10
---

# Ounce-Core checks how ARM64 programs behave

Ounce-Core runs supported ARM64 Linux programs through three CPU engines, compares the results with each other and with a reference, and helps you investigate differences.

**[Try it in your browser](https://hffgzktbcc-blip.github.io/ounce-core/playground/)** · **[Latest published release](https://github.com/hffgzktbcc-blip/ounce-core/releases/latest)**

## What it is

You ship a library built on x86. Will it give the same answer on ARM64? You may not own an ARM64 machine to find out.

Ounce-Core is an open-source Rust tool (MIT) that runs supported ARM64 Linux ELFs with `run-elf` and compares Interpreter, Tier-3 and Tier-4 results with a named reference (an Apple M3, `qemu-aarch64`, a native host build, or the suite's expected values — [which is which](https://github.com/hffgzktbcc-blip/ounce-core/blob/HEAD/docs/DETAILS.md#where-each-headline-number-comes-from)). Engine agreement is a regression check, not independent proof: the engines share one decoder. The [vision](https://github.com/hffgzktbcc-blip/ounce-core/blob/HEAD/docs/VISION.md) explains the aim.
