---
repo: "ericsssan/zcov"
name: "zcov"
description: "Cross-platform code coverage for Zig. One command, no external dependencies."
readmeQualityOk: true
url: "https://github.com/ericsssan/zcov"
language: "Zig"
languages: ["Zig"]
languagePcts: [96]
topics: ["cli", "code-coverage", "developer-tools", "testing", "tooling", "zig"]
stars: 9
forks: 3
openIssues: 4
closedIssues: 25
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-02-25T07:21:01Z"
lastCommitAt: "2026-12-29T00:11:18Z"
lastReleaseAt: "2026-12-26T03:29:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 97
undervaluedScore: 75
maintainers: ["ericsssan"]
openGraphImageUrl: "https://opengraph.githubassets.com/a74bb845829cf3f815baf7d3e839d223d6d24daa5033a762198f3cb37cdeacef/ericsssan/zcov"
fundingLinks: ["GITHUB:https://github.com/ericsssan"]
---

# zig-cov

> The coverage badge is measured by zig-cov on its own test suite.

Cross-platform code coverage for Zig. One command, no external dependencies.

```
zig-cov test
```

```
Filename                        Lines      Hit    Miss   Coverage
----------------------------------------------------------------
src/main.zig                       84       71      13      84.5%
src/coverage.zig                   58       58       0     100.0%
src/report/lcov.zig                32       32       0     100.0%
src/report/summary.zig             61       55       6      90.2%
----------------------------------------------------------------
Total                             235      216      19      91.9%
```

## Why

Zig has no native coverage tool. [Issue #352](https://github.com/ziglang/zig/issues/352) has been open since May 2017. Existing workarounds are fragmented:

| Tool | Platform | Requires |
|------|----------|---------|
| kcov | Linux; macOS works but requires build-from-source, code signing, and breaks on DWARF/clang updates; ARM64 untested | Homebrew deps + codesign |
| grindcov | Linux only | Valgrind (no ARM64 support) |
