---
repo: "gorse-io/goat"
name: "goat"
description: "Go assembly transpiler for C programming language support amd64, arm64, riscv64 and loong64"
readmeQualityOk: true
url: "https://github.com/gorse-io/goat"
language: "Go"
languages: ["Go"]
languagePcts: [93]
stars: 123
forks: 9
openIssues: 11
closedIssues: 17
watchers: 2
contributors: 10
recentReleases: 1
createdAt: "2023-07-03T13:20:16Z"
lastCommitAt: "2026-12-29T13:48:58Z"
lastReleaseAt: "2026-11-26T13:04:36Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 83
undervaluedScore: 33
maintainers: ["zhangzhenghao", "zhenghaoz", "sfc-gh-ravisharma"]
openGraphImageUrl: "https://opengraph.githubassets.com/4a7b0367e2d9e554e4e1b80ddac42d6f66ca1ac3bbc83018dfb5c4530bc392be/gorse-io/goat"
---

# GoAT

Go assembly transpiler for C programming languages. It help to utilize optimization from C compiler in Go projects. For example, generate SIMD vectorized functions for Go (refer to [How to Use AVX512 in Golang](https://gorse.io/posts/avx512-in-golang.html)).

## Prerequisites

The following packages are required:

- Ubuntu for AMD64:

```bash
sudo apt update
sudo apt install clang libc6-dev-i386
```

- Ubuntu for ARM64:

```bash
sudo apt update
sudo apt install clang
```

- macOS:

```bash
brew install llvm binutils

# Override the default clang and objdump to use Homebrew's version
export PATH="/opt/homebrew/opt/llvm/bin:$PATH"
export PATH="/opt/homebrew/opt/binutils/bin:$PATH"
```

- Windows:

Install LLVM and MinGW from the official website or use [Chocolatey](https://chocolatey.org/) package manager:

```bash
choco install llvm mingw
```

## Install

Install the latest version:

```bash
go install github.com/gorse-io/goat@latest
```

Or install the latest development version:

```bash
go install github.com/gorse-io/goat@main
```
