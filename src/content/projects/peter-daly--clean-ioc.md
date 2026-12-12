---
repo: "peter-daly/clean_ioc"
name: "clean_ioc"
description: "A simple IoC library for python"
readmeQualityOk: true
url: "https://github.com/peter-daly/clean_ioc"
homepage: "https://peter-daly.github.io/clean_ioc/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["dependency-injection", "inversion-of-control", "python3", "types"]
stars: 12
forks: 4
openIssues: 8
closedIssues: 1
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2023-01-24T22:43:29Z"
lastCommitAt: "2026-12-12T18:46:49Z"
lastReleaseAt: "2026-09-10T16:30:10Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 51
undervaluedScore: 37
maintainers: ["peter-daly", "pdbark", "m-roberts"]
openGraphImageUrl: "https://opengraph.githubassets.com/37955805269620336ca4b87bc0d51691c0785950b25b2e7818ebc1b630b89567/peter-daly/clean_ioc"
---

# Clean IoC

Clean IoC is a typed dependency-injection container for Python 3.11+. Version 2 separates mutable composition from
immutable runtime execution:

1. Register components with `ContainerBuilder`.
2. Call `build()` to compile the executable dependency plan; use a separate fresh builder’s `verify()` for CI checks.
3. Resolve from the immutable `Container` or a lightweight `Scope`.

Constructors, factories, generators, and context managers do not run during the build. Explicit `derive(...)` argument
policies do run at build time because their concrete results become part of the frozen plan. At runtime, Clean IoC
executes the compiled activation instructions and maintains lifespan caches and cleanup state. It does not rebuild the
dependency graph during resolution.

The compiled graph is also an application policy surface. Custom validation rules can enforce architecture,
registration conventions, required decorators, metadata, and even source-level AST rules before runtime.
