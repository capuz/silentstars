---
repo: "fenollp/supergreen"
name: "supergreen"
description: "A way for cargo to build crates locally or remotely and share and fine-grained--cache them via a Docker registry."
readmeQualityOk: true
url: "https://github.com/fenollp/supergreen"
homepage: "https://cargo.green"
language: "Dockerfile"
languages: ["Dockerfile"]
languagePcts: [92]
topics: ["buildkit", "buildx", "hacktoberfest", "rustc", "cargo", "cargo-plugin", "cargo-subcommand", "docker-builder", "docker-hosts"]
stars: 23
forks: 2
openIssues: 2
closedIssues: 1
watchers: 3
contributors: 2
recentReleases: 2
createdAt: "2023-07-02T10:11:21Z"
lastCommitAt: "2026-12-27T18:23:29Z"
lastReleaseAt: "2026-12-19T11:59:21Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 61
maintainers: ["fenollp", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/661267868/a65188b4-bb1a-4cd0-acb3-00ece7105ff0"
---

# [`supergreen`](https://github.com/fenollp/supergreen) ~ Faster Rust builds!

[`cargo-green`](https://github.com/fenollp/supergreen/blob/HEAD/cargo-green): a cached & remote-ready Rust projects builder.

`cargo-green` is
* a [`cargo`](https://doc.rust-lang.org/cargo/) plugin that sets a `$RUSTC_WRAPPER` then calls `cargo`.
* a [`RUSTC_WRAPPER`](https://doc.rust-lang.org/cargo/reference/environment-variables.html#environment-variables-cargo-reads) that builds Dockerfiles
* by forwarding `rustc` calls to [BuildKit](https://github.com/moby/buildkit) builders
