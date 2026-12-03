---
repo: "SirCypkowskyy/ExactDocs"
name: "ExactDocs"
description: "Self-hosted, version-accurate documentation for AI coding agents. MCP server, one-command setup, no data leaves your network."
readmeQualityOk: true
url: "https://github.com/SirCypkowskyy/ExactDocs"
homepage: "https://sircypkowskyy.github.io/ExactDocs/"
language: "Python"
languages: ["Python"]
languagePcts: [79]
stars: 8
forks: 1
openIssues: 17
closedIssues: 309
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-11-03T18:32:47Z"
lastCommitAt: "2026-12-03T02:54:23Z"
lastReleaseAt: "2026-12-02T09:39:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 99
undervaluedScore: 65
maintainers: ["SirCypkowskyy", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d2c2087f7542e3fd2d3b8f8fbf03795ca19afa65a2d48600a7575fd7d8476840/SirCypkowskyy/ExactDocs"
---

A self-hosted MCP server that gives coding agents the docs of the library version you actually
  use, verbatim, with the file and commit they came from.

Coding agents answer from whatever documentation they can reach, and it is often written for a
different version than the one in your lockfile. ExactDocs imports the Markdown docs of your git
repositories at the tags, branches or commits you choose, and serves them to your agent over MCP
and to your team in a web UI. Ask about `v1.3` and you get the text of `v1.3`, word for word,
with its path and commit, or an explicit "no result". You never get a plausible paragraph from
`v1.4`.

It runs on your laptop or your own server, so private docs stay on your network. Its MCP tools and
library IDs match context7's, so an agent already set up for context7 only needs a new URL.

> **Note**
>
> The newest release is **v0.11.0** ([PyPI](https://pypi.org/project/exactdocs/), ghcr.io,
> [release notes](https://github.com/SirCypkowskyy/ExactDocs/releases/tag/v0.11.0)). This README
> describes the `develop` branch, which can be ahead of the release.
