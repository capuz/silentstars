---
repo: "jonathanperis/csharpc"
name: "csharpc"
description: "A C# front-end for LLVM: compiles C# source to small, fast native executables via Roslyn + LLVM — like clang, rustc and gollvm. Written in C#."
readmeQualityOk: true
url: "https://github.com/jonathanperis/csharpc"
homepage: "https://jonathanperis.dev/csharpc/"
language: "C#"
languages: ["C#"]
languagePcts: [88]
topics: ["aot", "aot-compilation", "codegen", "compiler", "compilers", "csharp", "dotnet", "garbage-collector", "llvm", "llvm-frontend"]
stars: 30
forks: 4
openIssues: 5
closedIssues: 397
watchers: 1
contributors: 3
recentReleases: 3
createdAt: "2026-10-22T11:58:54Z"
lastCommitAt: "2026-12-14T19:49:55Z"
lastReleaseAt: "2026-10-30T17:46:06Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 51
maintainers: ["jonathanperis", "slang25"]
openGraphImageUrl: "https://opengraph.githubassets.com/9fa5fe0014faaaf66b3ab3895fb3f38bf00f3443e0938ccec5067a35d7c1f863/jonathanperis/csharpc"
fundingLinks: ["GITHUB:https://github.com/jonathanperis", "BUY_ME_A_COFFEE:https://buymeacoffee.com/jonathanperis"]
---

# csharpc

**A C# front-end for LLVM.**
csharpc compiles C# source code straight to LLVM IR and then to small, fast native executables —
what `clang` is to C, `rustc` to Rust and `gollvm` to Go.

**[Website & Documentation](https://jonathanperis.dev/csharpc/)** · **[Codebase Map](https://jonathanperis.dev/csharpc/codebase/)** · **[Roadmap](https://github.com/jonathanperis/csharpc/blob/HEAD/docs/06-roadmap.md)** · **[Status](https://github.com/jonathanperis/csharpc/blob/HEAD/docs/20-status.md)**

```mermaid
flowchart LR
    src["C# source<br/>.cs / .csproj"] --> roslyn["Roslyn<br/>parse · bind · diagnose"]
    roslyn --> cfg["ControlFlowGraph<br/>csharpc's MIR"]
    cfg --> lower["csharpc lowering<br/>generics · closures · async · EH"]
    corelib["Framework IL + C# corelib<br/>BCL · runtime contracts"] --> lower
    lower --> ir["LLVM IR"]
    ir --> opt["LLVM optimizer<br/>whole-program LTO"]
    rt["csrt runtime<br/>GC · threads · unwinding"] --> opt
    opt --> link["codegen + clang link"] --> exe(["native executable"])
```
