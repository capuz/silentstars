---
repo: "git-pkgs/brief"
name: "brief"
description: "A single-binary CLI tool that detects a software project's toolchain, configuration, and conventions, then outputs a structured report."
readmeQualityOk: true
url: "https://github.com/git-pkgs/brief"
homepage: "https://git-pkgs.dev"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["ai-agents", "cli", "developer-tools", "go", "static-analysis", "git-pkgs", "golang"]
stars: 95
forks: 8
openIssues: 9
closedIssues: 52
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-03-15T07:50:13Z"
lastCommitAt: "2026-12-01T12:00:14Z"
lastReleaseAt: "2026-04-11T19:12:24Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 96
undervaluedScore: 40
maintainers: ["andrew", "dependabot[bot]", "swpswpswp"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9a67d6aff218e75f148f724ccd50840fb1a8748e0ce9d1353310ec4cd7105e2/git-pkgs/brief"
fundingLinks: ["GITHUB:https://github.com/andrew", "KO_FI:https://ko-fi.com/andrewnez", "BUY_ME_A_COFFEE:https://buymeacoffee.com/andrewnez"]
---

# brief

A single-binary CLI tool that detects a software project's toolchain, configuration, and conventions, then outputs a structured report.

brief answers the bootstrap questions every AI coding agent, new contributor, and CI pipeline faces: what language is this, how do I install dependencies, how do I run the tests, what linter is configured.

It does not score, grade, or judge. It reports facts.

## Use with AI coding agents

Add this to your `CLAUDE.md`, `agents.md`, or equivalent agent instructions file:

```
Before starting work on this project, run `brief .` to understand the toolchain,
test commands, linters, and project conventions. If on a branch, also run
`brief diff` to see which parts of the toolchain are affected by your changes.
```

The agent will get back structured information about the project's language, package manager, test runner, linter, formatter, build tools, and more, so it doesn't have to guess or ask you. On a feature branch, `brief diff` narrows that down to just the tools relevant to what's been changed, so the agent knows which linters to run, which test frameworks matter, and which config files are in play.
