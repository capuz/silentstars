---
repo: "hlangdev/hv-lang"
name: "hv-lang"
description: "HV (\"H Vigil\") — Security-hardened systems dialect of the H programming language with dual-plane Broker/Target isolation, quantitative provenance, and verified HVBC policy bytecode"
readmeQualityOk: true
url: "https://github.com/hlangdev/hv-lang"
homepage: "https://h-lang.dev/hv/"
language: "C"
languages: ["C", "Shell"]
languagePcts: [57, 40]
topics: ["capsicum", "landlock", "programming-language", "sandbox", "seccomp", "security", "h-lang", "ai", "freebsd", "linux"]
stars: 1
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-12-22T00:02:37Z"
lastCommitAt: "2026-12-26T04:42:51Z"
lastReleaseAt: "2026-12-25T20:51:31Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 54
maintainers: ["buntatoes"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1506350615/124324cc-265d-4bce-99d9-0b101d7caf0a"
discussionCount: 1
promoted: true
postedAt: "2026-12-25T04:07:27.453Z"
---

[Wiki](https://github.com/hlangdev/hv-lang/blob/HEAD/wiki/Home.md)
| [Spec](https://github.com/hlangdev/hv-lang/blob/HEAD/SPEC.md)
| [Examples](https://github.com/hlangdev/hv-lang/blob/HEAD/examples/)
| [Benchmarks](https://github.com/hlangdev/hv-lang/blob/HEAD/BENCHMARKS.md)
| [Changelog](https://github.com/hlangdev/hv-lang/blob/HEAD/CHANGELOG.md)
| [H Language](https://h-lang.dev)

`hv-lang` is the repository for **HV ("H Vigil")** (`.hlv`), a security-hardened userspace dialect of the **H** programming language ([h-lang.dev/hv/](https://h-lang.dev/hv/)).

> **Note**
>
> AI has been used for codegen/docs throughout the project, but it is routinely audited by humans.

> **Note**
>
> HV also uses the **H** standard library (`std/`) for pure userspace modules (strings, math, collections, parsers, encoding, hashing, compression, etc.). OS capability operations (filesystem, networking, processes, environment reads, and Broker-held crypto) go through HV's Broker-backed `std/hv` module inside `with_intent`, since direct ambient OS syscalls are blocked in the sandboxed Target.
