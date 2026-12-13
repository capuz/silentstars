---
repo: "liamwarfield/blaze"
name: "blaze"
description: "Blaze: a Rust port of Bazel 9.3.2 (Linux x86-64), verified against the real Bazel as an oracle"
readmeQualityOk: true
url: "https://github.com/liamwarfield/blaze"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2026-11-18T14:45:51Z"
lastCommitAt: "2026-12-13T18:19:06Z"
lastReleaseAt: "2026-11-19T18:30:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 46
maintainers: ["liamwarfield"]
openGraphImageUrl: "https://opengraph.githubassets.com/3dfac189300deb0047b73275c113146f0369f1506dcd00afa3c157034748d424/liamwarfield/blaze"
---

# Blaze

Blaze is a Rust port of the [Bazel](https://github.com/bazelbuild/bazel) build system for Linux x86-64, aiming for feature completeness with **Bazel 9.3.2**.

## Why Blaze?

The original inspiration for this project was noticing how much memory Bazel's JVM server takes up on small VMs. Rewriting Bazel in Rust seemed like an easy way to get a meaningful efficiency boost and make it much more runnable for small projects on small machines.

## How It Works

Blaze is a faithful port of Bazel 9.3.2 rather than a clean-room reimplementation with different semantics:
