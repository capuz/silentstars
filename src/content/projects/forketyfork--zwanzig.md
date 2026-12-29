---
repo: "forketyfork/zwanzig"
name: "zwanzig"
description: "A static analyzer and linter for Zig"
readmeQualityOk: true
url: "https://github.com/forketyfork/zwanzig"
language: "Zig"
languages: ["Zig"]
languagePcts: [98]
topics: ["code-quality", "linter", "static-analysis", "zig"]
stars: 34
forks: 3
openIssues: 16
closedIssues: 65
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-01-19T05:38:40Z"
lastCommitAt: "2026-12-29T08:05:03Z"
lastReleaseAt: "2026-02-03T14:09:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 51
maintainers: ["forketyfork", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/81fdefa7b4e1ebb7cd20bfe6093bff886a34306c1e5cffdf37e5067abf3d4a26/forketyfork/zwanzig"
---

# zwanzig

Zwanzig is a static analyzer and linter for Zig code, combining fast AST/token rules with CFG-driven, path-sensitive analysis.

## Installation and usage

For a Zig project, prefer the [Zig build dependency](#zig-build-dependency): `build.zig.zon` pins one version for local runs and CI, and Zwanzig always embeds the frontend of the Zig release that builds your project. Use a [release binary](#release-binary) when you do not want Zwanzig in your build, or for a standalone CI job.

### Release binary

Download the archive for your platform from the [latest release](https://github.com/forketyfork/zwanzig/releases/latest):
