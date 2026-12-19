---
repo: "paulcodeman/kolibrios-rust-sdk"
name: "kolibrios-rust-sdk"
description: "Experimental Rust bindings and examples for KolibriOS, using a custom nightly target and FASM."
readmeQualityOk: true
url: "https://github.com/paulcodeman/kolibrios-rust-sdk"
language: "Rust"
languages: ["Rust"]
languagePcts: [54]
topics: ["kolibrios", "programming", "rust", "tagix-tech"]
stars: 14
forks: 2
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2023-03-11T21:38:43Z"
lastCommitAt: "2026-12-19T08:36:38Z"
lastReleaseAt: "2026-12-10T09:09:04Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 72
maintainers: ["paulcodeman", "Ercaner1988"]
openGraphImageUrl: "https://opengraph.githubassets.com/eafe1378609c8203c87b81e8738bdf19c97140bb571e5ed079738895022384b4/paulcodeman/kolibrios-rust-sdk"
---

# Rust for KolibriOS

Build 32-bit KolibriOS applications in Rust with a regular `fn main()`.
The experimental compiler and standard library are available in three kits:
cross-compilers for x64 Linux and Windows, and a compiler that runs directly
inside KolibriOS.

## Quick start: Linux and Windows

Download and extract your archive from
[GitHub Releases](https://github.com/paulcodeman/kolibrios-rust-sdk/releases/tag/v0.1.0-alpha.1).
The cross kits include Rust and the linker. You need Python 3.11 or newer,
but no separate Rust installation, FASM, Visual Studio, or WSL.

**Linux** (from the extracted directory):

```sh
python3 compile-kex.py hello.rs -o HELLO.KEX
```

**Windows** (PowerShell, from the extracted directory):

```powershell
py -3 compile-kex.py hello.rs -o HELLO.KEX
```

Use a new output filename on a local filesystem that supports hard links.
Copy `HELLO.KEX` to KolibriOS, open its debug board (`/sys/develop/board`),
and run the program. It prints `CROSS KOLIBRI STD: PASS`.
