---
repo: "alex09x/mitts"
name: "mitts"
description: "Fast Rust build system with a shared build cache. Reuse compiled dependencies across projects on the same machine."
readmeQualityOk: true
url: "https://github.com/alex09x/mitts"
homepage: "https://mittsbuild.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [81]
topics: ["action-cache", "artifact-cache", "build-cache", "build-system", "build-tool", "cargo", "ci", "compiler-cache", "content-addressable-storage", "cpp"]
stars: 173
forks: 17
openIssues: 0
closedIssues: 164
watchers: 10
contributors: 2
recentReleases: 10
createdAt: "2026-10-05T21:30:53Z"
lastCommitAt: "2026-12-25T09:57:44Z"
lastReleaseAt: "2026-10-27T09:37:14Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 36
maintainers: ["alex09x"]
openGraphImageUrl: "https://opengraph.githubassets.com/7057bf288d160d49dc7c6a48b39bb5f4af009d8d3304962df7a6bc5029488b44/alex09x/mitts"
discussionCount: 0
---

Mitts is a Rust build system with a shared, content-addressed build cache and explicit input tracking.
  It reads your existing <code>Cargo.toml</code> and <code>Cargo.lock</code>.

---

Install on Linux or macOS, then build any Cargo project:

```sh
curl -fsSL https://mittsbuild.com/install.sh | sh
cd your-cargo-project
mitts build
```

Windows and the details: [Quick start](#quick-start).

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
