---
repo: "cjshell/cjsh"
name: "cjsh"
description: "CJ's Shell (cjsh) POSIX shell scripting meets modern shell features"
readmeQualityOk: true
url: "https://github.com/cjshell/cjsh"
homepage: "https://cjshell.github.io/cjsh/"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [48, 20]
topics: ["posix", "shell", "unix", "unix-shell", "terminal"]
stars: 50
forks: 6
openIssues: 7
closedIssues: 18
watchers: 2
contributors: 7
recentReleases: 0
createdAt: "2025-01-21T19:21:15Z"
lastCommitAt: "2026-12-29T11:11:22Z"
lastReleaseAt: "2026-09-08T15:44:25Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 94
undervaluedScore: 54
maintainers: ["CadenFinley", "dependabot[bot]", "Pybsama"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/920223518/18dd0406-2272-4c61-8b2d-4253b0bdb75f"
---

# CJ's Shell (cjsh)&ensp;[](https://github.com/cjshell/cjsh/releases/latest)&ensp;[](https://github.com/cjshell/cjsh/actions/workflows/ci.yml)&ensp;[](https://cjshell.github.io/cjsh/)

cjsh combines POSIX shell scripting with fuzzy completion, syntax highlighting, multiline editing, and searchable history. One binary includes the shell and its editor.

## Why cjsh?

- **Four dialects.** Run native cjsh scripts or select POSIX mode with `--posix`. Use `--dialect` to try experimental support for `bash` (5.3) or `zsh`.
- **Compatibility.** The yash suite tests POSIX behavior. Oils also tests shell extensions. A separate check compares Bash mode with Bash 5.3 on the same scripts.
- **Performance.** Benchmarks compare native cjsh with Bash, Zsh, and fish across 12 noninteractive tasks. Each ratio includes startup. [See all timings and raw samples](https://cjshell.github.io/cjsh/reference/language-compatibility/#measured-results).

[Try cjsh in your browser](https://cjshell.github.io/cjsh/playground/) · [Quick start](https://cjshell.github.io/cjsh/how-to/quick-start/) · [Test results](https://cjshell.github.io/cjsh/reference/language-compatibility/#conformance-tests)
