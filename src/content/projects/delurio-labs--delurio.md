---
repo: "delurio-labs/delurio"
name: "delurio"
description: "The open checker and page of delurio-graph/0: check every graph in your own CI, offline, with GNU error lines and SARIF."
readmeQualityOk: true
url: "https://github.com/delurio-labs/delurio"
homepage: "https://delur.io"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
stars: 10
forks: 0
openIssues: 6
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-25T01:13:34Z"
lastCommitAt: "2026-12-15T23:35:56Z"
lastReleaseAt: "2026-12-01T12:26:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 53
maintainers: ["EsTharian"]
openGraphImageUrl: "https://opengraph.githubassets.com/32d03520458af8b0e2a3856d55c94675a55c478b72f517f6866050b763cc2e7b/delurio-labs/delurio"
---

# delurio

The open checker and page of **delurio-graph/0**, a format for writing a product's flows, screens and API as one graph that people review in words, that is checked against the code, replayed on the real app and turned into tutorials. The format is [SPEC.md](https://github.com/delurio-labs/delurio/blob/HEAD/SPEC.md).

`delurio` is the part a project's own CI runs. It reads graph files and nothing else: there is no network, no account and no model. It is written in Rust and ships as a binary, a container image and an npm package, all built from the same tag. [CHANGELOG.md](https://github.com/delurio-labs/delurio/blob/HEAD/CHANGELOG.md) says what each release changed.

## Install

`delurio` is one program with no runtime of its own to install. Pin an exact version in a project, in whichever way it
already installs its tools:

```sh
npm install --save-dev --save-exact @delurio/cli   # then: npx delurio check graphs --strict
cargo install --locked --git https://github.com/delurio-labs/delurio --tag v<x.y.z> delurio   # then: delurio check graphs --strict
```
