---
repo: "zane-lang/compiler"
name: "compiler"
description: "The compiler for the Zane programming language"
readmeQualityOk: true
url: "https://github.com/zane-lang/compiler"
language: "OCaml"
languages: ["OCaml"]
languagePcts: [60]
topics: ["compiler", "low-level", "optimization"]
stars: 8
forks: 1
openIssues: 28
closedIssues: 48
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-01-03T16:16:20Z"
lastCommitAt: "2027-01-02T10:40:12Z"
lastReleaseAt: "2027-01-01T21:28:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 75
maintainers: ["TheLazyCat00", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6f0f1a92b1b04c4621d481e520d412bbe5ac6f9c761c44417aed8d71b9691e7f/zane-lang/compiler"
---

# Zane compiler

This repository holds **`zanec`**, the compiler for the
[Zane](https://github.com/zane-lang/zane) programming language, and the C
runtime every Zane program links with.

**Want to write Zane programs?** You don't need this repository. Install the
[`zane`](https://github.com/zane-lang/zane) command, which downloads released
compilers and runs them for you. This README is for people who want to work on
the compiler itself, or call `zanec` directly.

## How the compiler works

`zanec` is written in OCaml and generates code through LLVM. A program passes
through six stages, each handing a tree to the next:

```text
source → CST → SST → TST → CGT → (optimized CGT) → binary
```

1. **parsing** reads source text into the concrete syntax tree (CST);
2. **desugaring** rewrites it to the simplified syntax tree (SST), which has one
   form for each construct;
3. **semantics** resolves names and checks types, producing the typed tree (TST);
4. **lowering** turns it into the code-generation tree (CGT);
5. **optimization**, in optimized builds, evaluates at compile time what the
   program would compute the same way every run;
6. **codegen** emits LLVM IR and links the binary.
