---
repo: "abemedia/stagelint"
name: "stagelint"
description: "Run commands like linters and formatters on staged git files"
readmeQualityOk: true
url: "https://github.com/abemedia/stagelint"
homepage: "https://stagelint.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["git", "linter", "stage-files", "cli", "developer-tools", "git-hooks", "pre-commit", "rust", "formatter", "pre-commit-hook"]
stars: 41
forks: 30
openIssues: 5
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2026-06-27T16:12:46Z"
lastCommitAt: "2026-12-10T18:43:34Z"
lastReleaseAt: "2026-09-19T00:20:15Z"
status: "thriving"
tags: ["hidden_gem", "funded", "fork_magnet"]
healthScore: 80
undervaluedScore: 45
maintainers: ["abemedia", "dependabot[bot]", "bottey-mcbotface[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/70699c63e7e29f9337d9dc0dca42656e844d944fe0efcec05300e93b38bbc8c4/abemedia/stagelint"
fundingLinks: ["GITHUB:https://github.com/abemedia", "BUY_ME_A_COFFEE:https://buymeacoffee.com/abemedia", "CUSTOM:https://www.paypal.me/abemedia"]
discussionCount: 0
---

# stagelint <img src="https://stagelint.dev/logo.svg" align="left" width="40" alt="">

Run commands like linters and formatters on staged git files.

- **Safe.** Partially staged files are three-way merged, so a conflicting edit never aborts your
  commit.
- **Universal.** A single binary with no runtime - the same tool in Node, Python, Go, Rust or a
  polyglot monorepo.
- **Fast.** Written in Rust, it is [5 to 30 times faster](#benchmarks) than pre-commit, lint-staged,
  Lefthook and nano-staged.

## Why stagelint?

Running formatters before a commit is easy until you stage part of a file. You stage the hunks you
want and leave the rest in your working tree - a debug line, a half-finished function. A formatter
rewrites the whole file, so its output has to be reconciled with your unstaged changes. Most tools
give up and abort the commit or, worse, commit them along with the fix.

stagelint stashes the unstaged edits, runs your commands, then three-way merges the result. What you
staged gets formatted, what you did not stays exactly where you left it, and the commit goes through
either way.

**[Read the documentation](https://stagelint.dev)**
