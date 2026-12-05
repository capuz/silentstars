---
repo: "CoreTrace/coretrace-stack-analyzer"
name: "coretrace-stack-analyzer"
description: "LLVM-based static analysis tool that detects stack overflows, unsafe stack operations, and recursion-related vulnerabilities in C and C++ code"
readmeQualityOk: true
url: "https://github.com/CoreTrace/coretrace-stack-analyzer"
language: "C++"
languages: ["C++"]
languagePcts: [73]
topics: ["bug-report", "c", "cplusplus", "cpp", "llvm", "solver", "static-analysis", "z3"]
stars: 11
forks: 1
openIssues: 61
closedIssues: 92
watchers: 1
contributors: 5
recentReleases: 2
createdAt: "2025-04-07T15:58:42Z"
lastCommitAt: "2026-12-05T12:27:54Z"
lastReleaseAt: "2026-09-25T00:24:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 71
maintainers: ["SizzleUnrlsd"]
openGraphImageUrl: "https://opengraph.githubassets.com/9939a0d3a2d52094c7291307ca953a6fa9b623af8d33b00a1b86aea21e4de559/CoreTrace/coretrace-stack-analyzer"
---

# coretrace-stack-analyzer

#### BUILD (macOS/Linux)

The analyzer builds with LLVM and Clang 20 only. On macOS, install them with
`brew install llvm@20`, not `llvm`, which is a later version. On Ubuntu, install
`llvm-20-dev`, `libclang-20-dev` and `clang-20` from apt.llvm.org.

```zsh
./build.sh
```

The build script auto-detects LLVM/Clang using Homebrew (macOS) or
`llvm-config` (Linux). If detection fails, set `LLVM_DIR` and `Clang_DIR`.

Options:
- `--build-dir <dir>` (default: `build`)
- `--type <Release|Debug|RelWithDebInfo>` (default: `Release`)
- `--generator <Ninja|Unix Makefiles>`
- `--jobs <n>`
- `--llvm-dir <path>` / `--clang-dir <path>`
- `--clean`
- `--configure-only`

Examples:
```zsh
./build.sh --type Release
./build.sh --type Debug --build-dir out/build
LLVM_DIR=/opt/llvm/lib/cmake/llvm Clang_DIR=/opt/llvm/lib/cmake/clang ./build.sh --generator Ninja
```
