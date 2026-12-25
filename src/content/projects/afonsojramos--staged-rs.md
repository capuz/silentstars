---
repo: "afonsojramos/staged-rs"
name: "staged-rs"
description: "Fast, zero-C Rust engine and CLI for running tasks on Git staged files"
readmeQualityOk: true
url: "https://github.com/afonsojramos/staged-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
stars: 6
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-21T10:07:08Z"
lastCommitAt: "2026-12-25T03:54:14Z"
lastReleaseAt: "2026-12-24T14:41:42Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 98
undervaluedScore: 62
maintainers: ["afonsojramos", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/236104ca61bdd6dc440ce022468bc023fae41372919ef62f1128a6817ad664b8/afonsojramos/staged-rs"
fundingLinks: ["GITHUB:https://github.com/afonsojramos"]
---

# staged-rs

**Fast, zero-C Rust engine and CLI for running tasks on Git staged files.**

Runs your `lint-staged` 17 config as it is, adds a config format that knows what fixes and what checks, and embeds as the native engine of [`vite-plus`](https://github.com/voidzero-dev/vite-plus) (`vp staged`).

  &middot;
  &middot;
  &middot;
  &middot;
  &middot;
  &middot;

---

`staged-rs` splits staged-file task execution into two crates:

- **[`staged-core`](https://github.com/afonsojramos/staged-rs/blob/HEAD/crates/staged-core/README.md)** is a pure-Rust library crate with a single dependency (`thiserror`). It has no async runtime, no `libgit2`, no C toolchain, and no config parser. Hosts such as `vite-plus` link it directly into an existing binary or N-API addon.
- **[`staged-cli`](https://github.com/afonsojramos/staged-rs/blob/HEAD/crates/staged-cli/README.md)** is the standalone `staged` binary. It reads existing `lint-staged` and `staged` configs (JSON, TOML, YAML, `package.json`, `package.yaml`, and JS/TS modules on demand), discovers per-package configs in monorepos, and runs hooks without starting Node.js unless a JS or TS config has code.
