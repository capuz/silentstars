---
repo: "hlangdev/hv-lang"
name: "hv-lang"
description: "HV (\"H Vigil\") — Security-hardened systems dialect of the H programming language with dual-plane Broker/Target isolation, quantitative provenance, and verified HVBC policy bytecode"
readmeQualityOk: true
url: "https://github.com/hlangdev/hv-lang"
homepage: "https://h-lang.dev/hv/"
language: "C"
languages: ["C", "Shell"]
languagePcts: [60, 36]
topics: ["capsicum", "landlock", "programming-language", "sandbox", "seccomp", "security", "h-lang", "ai", "freebsd", "linux"]
stars: 1
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-22T00:02:37Z"
lastCommitAt: "2026-12-25T04:39:52Z"
lastReleaseAt: "2026-12-25T02:23:57Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 51
maintainers: ["buntatoes"]
openGraphImageUrl: "https://opengraph.githubassets.com/860eb6a5f0c8333dd98d072ce6017445b0ef5feafcd2af001fe4cffeec61f9a1/hlangdev/hv-lang"
promoted: true
postedAt: "2026-12-25T04:07:27.453Z"
---

[Spec](https://github.com/hlangdev/hv-lang/blob/HEAD/SPEC.md)
| [Examples](https://github.com/hlangdev/hv-lang/blob/HEAD/examples/)
| [Benchmarks](https://github.com/hlangdev/hv-lang/blob/HEAD/BENCHMARKS.md)
| [Changelog](https://github.com/hlangdev/hv-lang/blob/HEAD/CHANGELOG.md)
| [H Language](https://h-lang.dev)

`hv-lang` is the repository for **HV ("H Vigil")** (`.hlv`), a security-hardened userspace dialect of the **H** programming language ([h-lang.dev/hv/](https://h-lang.dev/hv/)).

> **Note**
>
> AI has been used for codegen/docs throughout the project, but it is routinely audited by humans.

## HV vs H: Choosing the Right Dialect

HV shares H's core syntax, static `nil` safety, native LLVM/C11 codegen, and hybrid GC + `@[nogc]` model, so hot paths inside the Target still drop down to `@[nogc]` and raw pointers just like H. The difference is the execution model and target environment:
