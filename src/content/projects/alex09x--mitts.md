---
repo: "alex09x/mitts"
name: "mitts"
description: "Fast Rust build system with a shared build cache. Reuse compiled dependencies across projects on the same machine."
readmeQualityOk: true
url: "https://github.com/alex09x/mitts"
homepage: "https://mittsbuild.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [78]
topics: ["action-cache", "artifact-cache", "build-cache", "build-system", "build-tool", "cargo", "ci", "compiler-cache", "content-addressable-storage", "cpp"]
stars: 11
forks: 1
openIssues: 1
closedIssues: 83
watchers: 2
contributors: 2
recentReleases: 10
createdAt: "2026-10-05T21:30:53Z"
lastCommitAt: "2026-12-12T17:48:21Z"
lastReleaseAt: "2026-10-27T09:37:14Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 60
maintainers: ["alex09x", "jmg-duarte"]
openGraphImageUrl: "https://opengraph.githubassets.com/31ee1f9405d899761fed27e3e13f1b9b2a2fa7bdd8c9f88386784d34138ae500/alex09x/mitts"
discussionCount: 0
---

Mitts is a Rust build system with a shared, content-addressed build cache and explicit input tracking.
  It reads your existing <code>Cargo.toml</code> and <code>Cargo.lock</code>.

---

Mitts plans the workspace itself and invokes `rustc` directly. Every
compile action gets a key derived from all of its inputs. The output is stored
once in a machine-wide immutable store and restored into every workspace that
needs it, across projects, worktrees and branches. Your own crates (workspace
members and path dependencies) change with every edit, so they are built into
the project's `target/`, as with Cargo; the shared store holds the dependencies.

If an input cannot be accounted for, the action is rebuilt, not guessed.

## The problem

Cargo's build cache lives in each workspace's `target/` directory. Anything
that creates a new `target/` starts from zero:

- a second checkout or `git worktree` of the same repository,
- switching to a branch that changes `Cargo.lock`, then switching back,
- another project that depends on the same crates with the same features,
- parallel coding agents, each working in its own worktree.
