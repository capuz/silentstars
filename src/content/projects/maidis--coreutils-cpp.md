---
repo: "maidis/coreutils-cpp"
name: "coreutils-cpp"
description: "GNU Core Utilities in Modern C++"
readmeQualityOk: true
url: "https://github.com/maidis/coreutils-cpp"
homepage: "https://maidis.github.io/coreutils-cpp/"
language: "C++"
languages: ["C++"]
languagePcts: [91]
stars: 6
forks: 0
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 8
createdAt: "2021-02-18T19:02:56Z"
lastCommitAt: "2027-01-01T11:40:59Z"
lastReleaseAt: "2027-01-01T11:23:17Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "release_machine"]
healthScore: 70
undervaluedScore: 69
maintainers: ["maidis", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/de97402874b82dd59359aa065804afa6f7ea0a6de0c52cbfa705509a61583ff8/maidis/coreutils-cpp"
---

# coreutils-cpp

**A textbook showcase of Modern C++26 and the C++ Standard Library (`std`), expressed through classic UNIX Core Utilities.**

This repository is **not** a bloated drop-in GNU clone. Every utility here is a **completely self-contained, single `.cpp` file** (14–284 lines, average ~128 lines) written using **only the C++26 Standard Library** — with:

* **Zero external libraries** (no Boost, no third-party dependencies)
* **Zero OS-specific headers** (no `<unistd.h>`, no `<windows.h>`, no `<sys/*>`)
* **Zero `#ifdef` platform hacks** (identical code compiles on Linux, macOS, Windows, and Haiku OS)
* **Zero `reinterpret_cast` & zero manual memory management** (`std::as_bytes`, `std::bit_cast`, RAII — enforced in CI)
* **Zero shared framework boilerplate** — open any `.cpp` file and compile it directly in one command!
* **43 compile-time `static_assert` self-tests** — CRC-32, MD5, SHA-256, BLAKE2b, Base64, Base32, POSIX path rules, overflow-checked `expr` arithmetic, and 64-bit Mersenne primality proofs run at *compile time*!
