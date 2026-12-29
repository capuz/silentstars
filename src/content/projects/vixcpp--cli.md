---
repo: "vixcpp/cli"
name: "cli"
description: "Command-line interface for the Vix Toolchain."
readmeQualityOk: true
url: "https://github.com/vixcpp/cli"
homepage: "https://vixcpp.com"
language: "C++"
languages: ["C++"]
languagePcts: [79]
topics: ["backend", "cpp", "cpp20", "cross-platform", "http-server", "modular", "repl", "runtime", "vix", "vixcpp"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-10-03T14:39:18Z"
lastCommitAt: "2026-12-29T17:06:12Z"
lastReleaseAt: "2026-01-23T09:21:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 72
maintainers: ["GaspardKirira"]
openGraphImageUrl: "https://opengraph.githubassets.com/88e2b289769a2d610e4c2c624366e0e072d17f7498265a3728eacb9e65a0f039/vixcpp/cli"
---

# Vix.cpp CLI

The Vix command-line interface creates, builds, runs, tests, and manages dependencies for native C++ projects.

## Quick start

```sh
vix new hello
cd hello
vix build
vix run
```

For an existing C++ project, initialize Vix in its current directory:

```sh
vix init
vix build
vix run
```

## Commands

The Vix 3 command surface is intentionally small:

| Command | Purpose |
| --- | --- |
| `vix new <path>` | Create a minimal native Vix project. |
| `vix init` | Initialize the current directory as a Vix project. |
| `vix build [target-or-source.cpp]` | Build the project, target, or one C++ source file. |
| `vix run [target-or-source.cpp]` | Build and run a project target or one C++ source file. |
| `vix dev` | Run the project while watching for changes. |
| `vix test` | Run registered project tests. |
| `vix add <publisher>/<package>` | Add a Registry dependency. |
| `vix remove <publisher>/<package>` | Remove a root dependency. |
| `vix update` | Update dependencies and the lockfile. |
| `vix install` | Materialize dependencies already recorded in `vix.lock`. |
