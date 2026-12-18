---
repo: "purebred-mua/purebred"
name: "purebred"
description: "A terminal based mail user agent based on notmuch"
readmeQualityOk: true
url: "https://github.com/purebred-mua/purebred"
language: "Haskell"
languages: ["Haskell"]
languagePcts: [98]
topics: ["brick", "tui", "haskell", "mua", "email", "notmuch"]
stars: 149
forks: 20
openIssues: 40
closedIssues: 177
watchers: 8
contributors: 7
recentReleases: 0
createdAt: "2017-07-18T04:34:12Z"
lastCommitAt: "2026-12-18T22:18:06Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "legacy_hero"]
healthScore: 96
undervaluedScore: 28
maintainers: ["romanofski"]
openGraphImageUrl: "https://opengraph.githubassets.com/c3d4c8cb5f0598cbfa173ce3b7aeac7a72f943db1943969fa5c84c33c7d38b2f/purebred-mua/purebred"
---

# purebred

An MUA built around [_notmuch_](https://notmuchmail.org/).

Purebred aims to pair security with ease of use. Its central design principle
is to use Haskell's type system wherever possible to enforce correctness,
catching invalid combinations at compile time rather than leaving them to fail
at runtime.

## Design

Purebred uses Haskell's type system to check configuration and extensions
before running them. Configuration is compiled through Dyre by design:
type errors are caught at compile time, and plugin types describe their hooks
and required capabilities. Explicit capability annotations let users reject
plugin upgrades that require broader access. These checks support correctness
and security, but do not guarantee freedom from runtime errors or sandbox
arbitrary Haskell code.
