---
repo: "tadoku/tadoku"
name: "tadoku"
description: "Tadoku is a friendly foreign-language reading contest aimed at building a habit of reading in your non-native languages."
readmeQualityOk: true
url: "https://github.com/tadoku/tadoku"
homepage: "https://tadoku.app"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [45, 35]
topics: ["language-learning", "contest-platform"]
stars: 29
forks: 7
openIssues: 163
closedIssues: 484
watchers: 1
contributors: 9
recentReleases: 0
createdAt: "2019-01-08T11:18:02Z"
lastCommitAt: "2026-12-26T20:36:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 95
undervaluedScore: 62
maintainers: ["antonve"]
openGraphImageUrl: "https://opengraph.githubassets.com/5bdd77725234c9898767f05b172de458447be223904a2a86939eb83055cca089/tadoku/tadoku"
---

# Tadoku Monorepo

Developer documentation lives in [`docs/docs`](https://github.com/tadoku/tadoku/blob/HEAD/docs/docs) and is published at https://tadoku.github.io/tadoku/.
Agents start at [`AGENTS.md`](https://github.com/tadoku/tadoku/blob/HEAD/AGENTS.md).

Tadoku is a foreign-language immersion tracker and contest platform: learners
log reading and listening, join contests with registration windows and compare
scores on leaderboards.

## Getting started

Install [Bazelisk](https://github.com/bazelbuild/bazelisk); it runs the Bazel
version pinned in `.bazelversion`.

```sh
eval "$(tools/test-services.sh up)"       # disposable services the backend tests need
bazel test //services/...                 # backend build and tests
tools/check                               # the CI checks for your changed paths
cd frontend && pnpm paper-styleguide      # Paper styleguide (no dev overlay)
```
