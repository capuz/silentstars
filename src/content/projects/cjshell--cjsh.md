---
repo: "cjshell/cjsh"
name: "cjsh"
description: "CJ's Shell (cjsh) POSIX shell scripting meets modern shell features"
readmeQualityOk: true
url: "https://github.com/cjshell/cjsh"
homepage: "https://cjshell.github.io/cjsh/"
language: "C++"
languages: ["C++"]
languagePcts: [49]
topics: ["posix", "shell", "unix", "unix-shell", "terminal"]
stars: 48
forks: 2
openIssues: 0
closedIssues: 7
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2025-01-21T19:21:15Z"
lastCommitAt: "2026-12-26T19:49:14Z"
lastReleaseAt: "2026-09-08T15:44:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 57
maintainers: ["CadenFinley"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/920223518/18dd0406-2272-4c61-8b2d-4253b0bdb75f"
---

# CJ's Shell (cjsh)

[Documentation](https://cjshell.github.io/cjsh/) · [Try it in your browser](https://cjshell.github.io/cjsh/playground/) · [Quick start](https://cjshell.github.io/cjsh/how-to/quick-start/)

cjsh combines POSIX shell scripting with fuzzy completion, syntax highlighting, multiline editing, and searchable history. One binary includes the shell and its editor.

## Why cjsh?

- **Three dialects.** Run native cjsh scripts, select POSIX mode with `--posix`, or try experimental Bash 5.3 support with `--dialect bash`.
- **Conformance.** Native and POSIX modes must each pass more than 12,000 tests from Oils and yash.
- **Performance.** cjsh shows completions while it loads descriptions. In native mode, `text=$(<file)` reads a file without starting a subshell or running `cat`.

See [how cjsh tests conformance and performance](https://cjshell.github.io/cjsh/reference/language-compatibility/#conformance-tests).

## Install

Use Homebrew on macOS or Linux.

```sh
brew install cjshell/tap/cjsh
cjsh
```
