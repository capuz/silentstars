---
repo: "hakaioffsec/lyra"
name: "lyra"
description: "An LLVM IR Obfuscator for Rust"
readmeQualityOk: true
url: "https://github.com/hakaioffsec/lyra"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [48, 36]
stars: 42
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-08-04T20:03:51Z"
lastCommitAt: "2026-12-12T18:53:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 32
maintainers: ["b1scoito", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e29d44fdd90db28c28bc2e47def6d8961120a84f193854ee59181f33623447bb/hakaioffsec/lyra"
---

# Lyra

Lyra obfuscates Rust crates through Cargo and C/C++ translation units through
Clang, without changing application source. It transforms LLVM IR and can also
clean up selected metadata in Windows PE outputs produced through the Cargo workflow.
Obfuscation changes representation; it does not guarantee secrecy or detection evasion.

## Build and install

Lyra requires **Rust 1.100.0**, **Python 3.12+**, and a prepared **LLVM/Clang 23.1.6**
SDK. The instructions below build LLVM from source, including Lyra's required
compiler patches. You do **not** need an existing LLVM installation for this route.

### What the LLVM directories mean

| Directory | Meaning |
|---|---|
| **Stock SDK** (`--base-prefix`, optional) | An untouched upstream LLVM 23.1.6 installation containing `bin/llvm-config`, headers and static libraries. Not an LLVM source checkout or just its `bin` directory. |
| **Private SDK** (`--prefix`) | The patched installation created for Lyra. `LLVM_SYS_231_PREFIX` points here; `LYRA_LLVM_BIN` points to its `bin` directory. |
| **Work directory** (`--work-dir`) | Downloaded source and compiler build files. Keep it separate from both SDK directories. |
