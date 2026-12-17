---
repo: "lu-zero/portage-cli"
name: "portage-cli"
description: "Command line tools for Gentoo"
readmeQualityOk: true
url: "https://github.com/lu-zero/portage-cli"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 8
forks: 3
openIssues: 6
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-05-16T09:07:13Z"
lastCommitAt: "2026-12-17T05:32:13Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 80
undervaluedScore: 46
maintainers: ["lu-zero"]
openGraphImageUrl: "https://opengraph.githubassets.com/fbcf4df342c28a3554dc73c14d58cc0fc0a44b88b899d451693129038fbfc098/lu-zero/portage-cli"
fundingLinks: ["GITHUB:https://github.com/lu-zero", "LIBERAPAY:https://liberapay.com/lu_zero"]
---

# portage-cli

A Rust reimplementation of the Gentoo Portage command-line tools, built on a
family of purpose-built crates for parsing atoms, metadata, repositories, and
the installed package database. `em` is the unified front-end binary; it
dispatches to subcommands corresponding to the traditional tools: `emerge`,
`equery`, `euse`, `emaint`, and others.

> **Note**: For a more mature Rust-based alternative, see
> [Pkgcraft](https://pkgcraft.github.io/).

> **Warning**: This codebase is currently mainly slop-coded and has not yet been
> thoroughly audited, some crates are already polished up to a degree and perform
> correctly. Use at your own risk.

> **Pre-release**: This is development source from `git`, before the first
> release of `portage-cli` and `em` on crates.io. See
> [`docs/design/architecture.md`](https://github.com/lu-zero/portage-cli/blob/HEAD/docs/design/architecture.md) for the
> published/local-only breakdown.

## Performance

`em -p` against `emerge -p` with both of em's resolvers, and `em -s` against
`emerge -s`, on thalia, an AmpereOne server pinned to one NUMA node (medians of
seven interleaved runs, December 2026):
