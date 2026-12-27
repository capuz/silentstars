---
repo: "phate/jlm"
name: "jlm"
description: "A research compiler for exploring the Regionalized Value State Dependence Graph (RVSDG) intermediate representation"
readmeQualityOk: true
url: "https://github.com/phate/jlm"
language: "C++"
languages: ["C++"]
languagePcts: [99]
topics: ["rvsdg", "compiler", "compiler-optimization", "compilers", "llvm-ir"]
stars: 87
forks: 21
openIssues: 54
closedIssues: 132
watchers: 5
contributors: 12
recentReleases: 0
createdAt: "2017-08-31T16:06:42Z"
lastCommitAt: "2026-12-27T09:37:55Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 94
undervaluedScore: 47
maintainers: ["phate", "sjalander", "haved"]
openGraphImageUrl: "https://opengraph.githubassets.com/449506f24e0161ebe109576052ba82714f21a3f7b9f6fc62ed8f7046d2dec86d/phate/jlm"
discussionCount: 7
---

# JLM: A research compiler based on the RVSDG IR

Jlm is an experimental compiler/optimizer that consumes and produces LLVM IR. It uses the
Regionalized Value State Dependence Graph (RVSDG) as intermediate representation for optimizations.

## Dependencies
* Clang/LLVM 18
* Doxygen 1.9.8
* `lit` 18

### HLS dependencies
* MLIR 18
* CIRCT that is built with LLVM/MLIR 18
* Verilator 4.038

### MLIR backend and frontend dependencies
* MLIR 18

### Optional dependencies
* gcovr, for computing code coverage summary

## Bootstrap
```
./configure.sh
make all
```

This presumes that the right version of llvm-config can be found in $PATH.
If that is not the case, you may need to explicitly configure it:

```
./configure.sh --llvm-config /path/to/llvm-config
make all
```

For working on the code, it is advisable to initialize header file
dependency tracking to ensure that dependent objects get recompiled when
header files are changed:

```
make depend
```

Additional information about supported build options is available via
`./configure.sh --help`. Useful options include specifying
`--target debug` to switch to a debug build target instead of the (default)
release target.
