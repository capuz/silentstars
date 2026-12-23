---
repo: "jonathanperis/csharpc"
name: "csharpc"
description: "A C# front-end for LLVM: compiles C# source to small, fast native executables via Roslyn + LLVM — like clang, rustc and gollvm. Written in C#."
readmeQualityOk: true
url: "https://github.com/jonathanperis/csharpc"
homepage: "http://jonathanperis.dev/csharpc/"
language: "C#"
languages: ["C#"]
languagePcts: [86]
topics: ["aot", "aot-compilation", "codegen", "compiler", "compilers", "csharp", "dotnet", "garbage-collector", "llvm", "llvm-frontend"]
stars: 103
forks: 5
openIssues: 7
closedIssues: 518
watchers: 3
contributors: 3
recentReleases: 4
createdAt: "2026-10-22T11:58:54Z"
lastCommitAt: "2026-12-23T10:40:27Z"
lastReleaseAt: "2026-12-23T03:50:03Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 100
undervaluedScore: 39
maintainers: ["jonathanperis"]
openGraphImageUrl: "https://opengraph.githubassets.com/b88c37794e9632264c7db835e21427803aa87d27c53425f4aae66696fa029ebe/jonathanperis/csharpc"
fundingLinks: ["GITHUB:https://github.com/jonathanperis", "BUY_ME_A_COFFEE:https://buymeacoffee.com/jonathanperis"]
---

# csharpc

**Compile C# straight to native.**
Turn C# source files, `.csproj` projects, and .NET IL assemblies into small, fast, hardened executables with Roslyn and LLVM 18 — standalone like `rustc`, or behind `PublishAot`.

**[Website & Docs](https://jonathanperis.dev/csharpc/) · [Quick Start](https://github.com/jonathanperis/csharpc/blob/HEAD/docs/getting-started.md) · [CLI Reference](https://github.com/jonathanperis/csharpc/blob/HEAD/docs/cli-reference.md) · [Capabilities](https://github.com/jonathanperis/csharpc/blob/HEAD/docs/capabilities.md) · [Benchmarks](https://github.com/jonathanperis/csharpc/blob/HEAD/docs/benchmarks.md) · [Codebase Map](https://jonathanperis.dev/csharpc/codebase/)**

```console
$ csharpc Hello.cs -O2 -o hello && ./hello
Hello from native C# (LLVM 18 + csrt)!
$ ls -lh hello
-rwxr-xr-x 1 dev dev 28K hello
```

Every test program must match `dotnet run` byte for byte on stdout and exit code. Priorities, in order: **security, speed, size**.
