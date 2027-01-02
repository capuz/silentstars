---
repo: "DecimalTurn/toml-patch"
name: "toml-patch"
description: "Patch, parse and stringify TOML while preserving comments, whitespace and formatting."
readmeQualityOk: true
url: "https://github.com/DecimalTurn/toml-patch"
homepage: "https://www.npmjs.com/package/@decimalturn/toml-patch"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [87]
topics: ["comment-preserving", "toml", "toml-config", "toml-parser", "toml-parsing", "toml-edit", "toml-patch", "comments", "toml-format", "toml-formatter"]
stars: 11
forks: 2
openIssues: 8
closedIssues: 26
watchers: 1
contributors: 4
recentReleases: 7
createdAt: "2025-03-24T20:46:33Z"
lastCommitAt: "2027-01-01T20:05:31Z"
lastReleaseAt: "2026-12-27T05:08:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 94
undervaluedScore: 81
maintainers: ["DecimalTurn", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/57901e3a3d79e0de1e78eeb1672ac726ac3c6af58e36bea2e309e3eca3f36eef/DecimalTurn/toml-patch"
fundingLinks: ["GITHUB:https://github.com/DecimalTurn"]
discussionCount: 2
postedAt: "2026-08-07T05:19:39.636Z"
---

# toml-patch

Patch, parse, and stringify [TOML](https://toml.io/en/) (v1.1.0) while preserving comments, whitespace and formatting.

This project started as a fork of the [original toml-patch](https://github.com/timhall/toml-patch) but has since evolved into a standalone project with significant improvements in reliability and features. We've added TOML v1.1 support, introduced new APIs like `TomlDocument` and `TomlFormat` classes, fixed numerous bugs through increase in testing namely with [toml-test](https://github.com/toml-lang/toml-test).

We hope that these improvements can be incorporated upstream one day if the original author returns, but until then, this project is the actively maintained version.

## Documentation

- [Installation](#installation)
- [API](#api)
- [Patch-lite](#patch-lite)
- [Comment ownership](#comment-ownership)
- [Date/time handling and Temporal](#datetime-handling--temporal)
- [Formatting](#formatting)
- [Changelog](https://github.com/DecimalTurn/toml-patch/blob/v3.3.7/CHANGELOG.md)
- [Contributing](https://github.com/DecimalTurn/toml-patch/blob/v3.3.7/CONTRIBUTING.md)
- [MIT License](https://github.com/DecimalTurn/toml-patch/blob/v3.3.7/LICENSE)
