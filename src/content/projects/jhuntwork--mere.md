---
repo: "jhuntwork/mere"
name: "mere"
description: "The mere package manager"
readmeQualityOk: true
url: "https://github.com/jhuntwork/mere"
homepage: "https://merelinux.org"
language: "Zig"
languages: ["Zig"]
languagePcts: [100]
topics: ["distro", "linux", "mere", "package-management", "package-manager", "zig"]
stars: 7
forks: 1
openIssues: 16
closedIssues: 17
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2019-08-23T14:17:58Z"
lastCommitAt: "2026-12-10T15:51:37Z"
lastReleaseAt: "2026-08-21T22:17:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "under_pressure"]
healthScore: 90
undervaluedScore: 73
maintainers: ["jhuntwork", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ea370dc1f8e11d92dee742aa98777efe1f43830c8953b8c4c41301268df6469b/jhuntwork/mere"
---

# mere

`mere` is the package manager and system-management tool for
[Mere Linux](https://merelinux.org), a lightweight Linux distribution built on
musl libc.

It takes the properties that make Nix compelling — an immutable package store,
atomic upgrades, build isolation, safe rollbacks — and keeps them close to
traditional Unix instead of fighting it. The system is designed to be legible:
everything lives on disk in a form you can read, inspect, and understand.

## How It Works

Packages are stored as immutable objects in a content-addressed store at
`/mere/store`. Each object is identified by a BLAKE3 hash of its contents, so
identity is unambiguous and multiple versions coexist safely.

Profiles are symlink trees that reference store objects. A system profile
defines which packages are visible; activating a new configuration creates a
new generation and swaps a single symlink. Rollback is the same operation in
reverse.

On a native Mere system, the root directories (`/bin`, `/lib`, `/usr/bin`, ...)
are themselves symlinks into the active profile, so switching generations
changes the entire system view atomically.
