---
repo: "MustacheCase/zanadir"
name: "zanadir"
description: "Open-source CI/CD security tool: finds the security checks your pipeline is missing, and the ones that can never fail the build. CLI, GitHub Action, Claude Code plugin and MCP server. GitHub Actions, GitLab CI and more."
readmeQualityOk: true
url: "https://github.com/MustacheCase/zanadir"
homepage: "https://mustachecase.github.io/"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["ci-cd", "cli", "code-quality", "devops", "devsecops", "github-actions", "golang", "pipeline-security", "sarif", "sast"]
stars: 216
forks: 78
openIssues: 14
closedIssues: 291
watchers: 1
contributors: 86
recentReleases: 0
createdAt: "2025-02-15T13:49:25Z"
lastCommitAt: "2026-12-29T05:35:35Z"
lastReleaseAt: "2026-08-22T18:18:21Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 99
undervaluedScore: 45
maintainers: ["tomersein", "noahkhomer18", "lschiaffino"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ac77700dc99c1f7d1625a73f5072a9587bed92c866b2f141d1d81e3f86f8300/MustacheCase/zanadir"
discussionCount: 1
---

zanadir is an open-source CI/CD security tool. It reads a repository's
pipeline, from GitHub Actions to GitLab CI, and reports which security and
quality checks are missing, or wired so they cannot fail a build.

## Try it

None of these touches your workflows:

- **In your browser:** [scan a public repository](https://mustachecase.github.io/scan/).
  Nothing to install, and the repository's files never leave your browser.
- **In Claude Code:** install the plugin and run `/zanadir:audit`. Claude
  explains the three findings that matter most and, if you agree, fixes them
  on a new branch. From then on, Claude hears from zanadir whenever its own
  edit makes your CI weaker (see [the plugin](#as-a-claude-code-plugin)).

  ```
  /plugin marketplace add MustacheCase/zanadir
  /plugin install zanadir@mustachecase
  /zanadir:audit
  ```

- **In your terminal:** `zanadir scan --dir .` ([install](#installation)).

A test repository whose gitleaks step ended in `|| true`, with no dependency or
code scanning. Shortened where marked `…`; the rest is as Claude Code printed it.
