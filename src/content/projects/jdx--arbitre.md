---
repo: "jdx/arbitre"
name: "arbitre"
description: "Lint, fix and run GitHub Actions workflows before you push."
readmeQualityOk: true
url: "https://github.com/jdx/arbitre"
homepage: "https://arbitre.jdx.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 421
forks: 17
openIssues: 3
closedIssues: 49
watchers: 3
contributors: 124
recentReleases: 10
createdAt: "2026-10-05T00:42:21Z"
lastCommitAt: "2026-12-18T14:48:08Z"
lastReleaseAt: "2026-11-12T18:02:50Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 98
undervaluedScore: 30
maintainers: ["jdx", "github-actions[bot]", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/46333a157e7bbbd2663685960f41aa38a0fcaeb4248ab5e29148fad24b2bacce/jdx/arbitre"
fundingLinks: ["GITHUB:https://github.com/jdx", "CUSTOM:https://jdx.dev"]
discussionCount: 8
---

# arbitre

**Lint, fix and run GitHub Actions workflows before you push.**

[Documentation](https://arbitre.jdx.dev) · [Playground](https://arbitre.jdx.dev/playground) · [Rules](https://arbitre.jdx.dev/rules) · [Changelog](https://github.com/jdx/arbitre/blob/main/CHANGELOG.md)

> arbitre was called jactionlint before v3: [the migration guide](https://arbitre.jdx.dev/v3-migration#jactionlint-is-now-arbitre) lists the new names.

arbitre is a linter and a local runner for GitHub Actions. It finds the bugs and the security holes in your workflows, composite actions and `dependabot.yml` and fixes what it can. It also runs the jobs of a workflow on your machine, actions included, with every step in a sandbox, and it updates the actions that your workflows use. One binary does the four things:
