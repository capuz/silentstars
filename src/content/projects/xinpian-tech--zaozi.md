---
repo: "xinpian-tech/zaozi"
name: "zaozi"
description: "A eDSL framework based on Scala and MLIR, focusing on the Hardware design."
readmeQualityOk: true
url: "https://github.com/xinpian-tech/zaozi"
language: "Scala"
languages: ["Scala"]
languagePcts: [98]
stars: 82
forks: 8
openIssues: 7
closedIssues: 1
watchers: 3
contributors: 8
recentReleases: 0
createdAt: "2024-12-02T22:23:24Z"
lastCommitAt: "2026-12-09T16:15:06Z"
status: "thriving"
tags: []
healthScore: 76
undervaluedScore: 40
maintainers: ["Clo91eaf", "sequencer", "unlsycn"]
openGraphImageUrl: "https://opengraph.githubassets.com/1cba47aa6910cd0fef119954fee5d5eede2f7be76ff03fc17a4f9c7051842b1e/xinpian-tech/zaozi"
---

# Zaozi

Zaozi is an experimental project aimed at rewriting Chisel in pure Scala 3.
It will not replace Chisel, but provide a minimized solution to create an plugable eDSL in Scala 3.
The goal of this project is providing an eDSL frontend framework for hardware designs. 

## Requirements

Zaozi compiles with `--release 25` (classfile major version `69`), so **JDK 25 is the minimum runtime and the only supported development JDK**. The supported setup path is `nix develop` against this repository's `flake.nix`, which provisions JDK 25 (`nixpkgs.jdk25`), Mill 1.1.2 (with `mill.jre = jdk25`), Scala 3.7.4, scala-cli 1.12.1, jextract (May 2025 source, built on JDK 25), MLIR / CIRCT, lit, and z3.

When the Mill toolchain or its dependencies change, regenerate the locked Maven
repository from the project root:

```bash
nix develop -c ./bump-mill-lock.sh
```

## Project Structure

- **mlirlib**:
A Java module that maintains all MLIR C-API definitions.
It can be a generic layer for any MLIR infrastructure in Scala 3.
