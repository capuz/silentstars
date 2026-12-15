---
repo: "azataiot/ag"
name: "ag"
description: "One store for the docs, memory, skills, rules and secrets of your coding agents"
readmeQualityOk: true
url: "https://github.com/azataiot/ag"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
stars: 6
forks: 1
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-06T13:00:00Z"
lastCommitAt: "2026-12-15T10:09:28Z"
lastReleaseAt: "2026-12-13T10:11:22Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 65
maintainers: ["azataiot", "azatai[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d9437547aed2354dff27606a5c6d0305c34c424327f161a095bbef33797157c7/azataiot/ag"
---

# ag

**One store for everything your coding agents write and read: docs, memory, skills, rules and secrets, the same on every machine and in every project.**

ag is a command line tool. Its command is `ag`. It keeps agent data in a git repository that you own, outside your projects, and syncs it between machines.

ag was named a3t, with the command `az`, before the rename. `az` and the project file `az.toml` still work, and `ag migrate` moves a setup to the new names: see [Move from az to ag](https://github.com/azataiot/ag/blob/HEAD/docs/install.md#move-from-az-to-ag).

## Beta status

ag is in beta and under active development. Before 1.0, configuration formats, specifications, and APIs may change between releases. We may remove obsolete behavior, so upgrades can require changes to your configuration or integrations.

## Why

You run coding agents in many repos and on more than one machine. Then these problems start:
