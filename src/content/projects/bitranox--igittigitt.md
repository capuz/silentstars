---
repo: "bitranox/igittigitt"
name: "igittigitt"
description: "Git-compatible .gitignore parser and path filter for Python: library and streaming CLI, include/whitelist mode, shutil.copytree filter, memory-bounded for millions of paths. Ships as a Claude Code plugin too."
readmeQualityOk: true
url: "https://github.com/bitranox/igittigitt"
homepage: "https://pypi.org/project/igittigitt/"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["claude-code", "claude-code-plugin", "cli", "cross-platform", "file-filter", "git", "gitignore", "gitignore-parser", "glob", "path-filter"]
stars: 31
forks: 8
openIssues: 0
closedIssues: 10
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2020-08-12T18:02:42Z"
lastCommitAt: "2026-11-30T14:14:29Z"
lastReleaseAt: "2020-09-18T20:23:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 99
undervaluedScore: 65
maintainers: ["bitranox", "wleeaf", "zzoraemon043"]
openGraphImageUrl: "https://opengraph.githubassets.com/46482dc5fcdf2b2d4190b58940b5f679f590eb9bbd1697b0e209be190e15a574/bitranox/igittigitt"
---

# igittigitt

`igittigitt` is a spec-compliant `.gitignore` parser for Python - a library **and** a
command-line tool. Point it at `.gitignore` rules (or pass rules as strings) and ask
whether a path is ignored, or use it directly as the `ignore=` callback of
`shutil.copytree`.

## Features

- **100% git-compatible matching.** The matching engine reproduces git's algorithm
  exactly - a single ordered pass with *last-matching-pattern-wins*, correct
  **negations** (`!pattern`), the rule that a file cannot be re-included when a parent
  directory is excluded, per-directory `.gitignore` precedence, anchors, trailing-slash
  (directory-only), `**` (a segment of three or more asterisks such as `***/build` counts
  as `**` too, as in git), `*`, `?` and `[...]` character classes. Compatibility is
  proven by a differential test suite that compares igittigitt against real `git
  check-ignore` on hundreds of generated cases. *(This fixes the negation and
  nested-precedence limitations of older releases.)*
- **Include / whitelist mode.** [`IncludeParser`](#whitelist--include-mode) inverts the
  logic: patterns describe what to **keep**.
