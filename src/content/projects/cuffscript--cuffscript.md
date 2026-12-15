---
repo: "cuffscript/cuffscript"
name: "cuffscript"
description: "A human-friendly programming language that is as easy as a game, as light as a feather, and as fast as a flash."
readmeQualityOk: true
url: "https://github.com/cuffscript/cuffscript"
homepage: "https://cuffscript.pages.dev/"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [75, 21]
topics: ["interpreter", "programming-language", "cpp17", "bytecode-interpreter", "bytecode-vm", "cross-platform", "cuffscript"]
stars: 7
forks: 3
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-09-03T11:40:48Z"
lastCommitAt: "2026-12-15T23:37:51Z"
lastReleaseAt: "2026-09-25T00:53:15Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "community_hub"]
healthScore: 99
undervaluedScore: 71
maintainers: ["minirang", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/02de6b7737815322f18b9185894039c440d7c200a2a37754791ee6189d6eb4e8/cuffscript/cuffscript"
discussionCount: 40
---

CuffScript is a lightweight scripting language designed for readable, natural-language-like syntax and simple general-purpose scripting. This repository brings together the language's core source code, documentation, command-line tools (including the REPL), an IDE, example programs, test files, logo assets, and other supporting resources.

The engine can be used through the command-line interpreter, embedded in a C++ application, or run in a browser through WebAssembly.

```cuff
str name = "World"

func greet(str person) do:
    return f"Hello, {person}!"
end

print(greet(name))
```

```output
Hello, World!
```

## Quick Start

### Install Requirements

Before building CuffScript, make sure you have:

- A C++17 compatible compiler (GCC, Clang, or MinGW-w64 on Windows)
- `make` available on your system (`mingw32-make` on Windows)

If you are using Linux or macOS, the standard system `make` should work. If you are on Windows, install MinGW-w64 and ensure it is on your `PATH` before running the build commands below. [Installation](https://github.com/cuffscript/cuffscript/blob/HEAD/docs/guide/installation.md) has the details for each platform.

### Build

On Linux or macOS:
