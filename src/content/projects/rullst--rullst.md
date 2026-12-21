---
repo: "Rullst/Rullst"
name: "Rullst"
description: "📜🦀🌐  Intelligent, Secure and Effortless Super Full-Stack Framework 🌐🦀📜\"Rust for those who want to build securely and easily, but not suffer\"🤖 The Next-Gen Paradigm: Designed for Humans & AI. Rullst is built from the ground up to be a developer-first framework, optimized for seamless AI-assisted coding and effortless human productivity."
readmeQualityOk: true
url: "https://github.com/Rullst/Rullst"
homepage: "https://rullst.win"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["framework", "framework-rust", "rust-web", "framework-rust-web", "rullst", "ai", "artificial-intelligence", "rust", "rust-crate", "rust-lang"]
stars: 22
forks: 7
openIssues: 45
closedIssues: 85
watchers: 0
contributors: 5
recentReleases: 7
createdAt: "2026-05-25T01:06:47Z"
lastCommitAt: "2026-12-21T10:38:33Z"
lastReleaseAt: "2026-10-24T20:53:09Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded", "release_machine"]
healthScore: 93
undervaluedScore: 56
maintainers: ["venelouis"]
openGraphImageUrl: "https://opengraph.githubassets.com/3014cc5257d7b6ead9b5b81f7fecd6964604ddcc0fd90ce5239e5e45c46cb2c6/Rullst/Rullst"
fundingLinks: ["GITHUB:https://github.com/Rullst", "GITHUB:https://github.com/venelouis", "KO_FI:https://ko-fi.com/venelouis", "LIBERAPAY:https://liberapay.com/venelouis", "CUSTOM:PIX = ajuda@creio.eu"]
discussionCount: 1
---

with secure headers and CSRF protection on from the first request and a WAF in production — built on Axum, Tokio and SQLx.

## 🧭 Why Rullst

Rust gives you excellent building blocks; Rullst puts them together for you.
One CLI generates a project whose security layers, tests and CI are already in
place, and the pieces a product needs (data, sign-in, jobs, mail, billing,
admin) come from one coordinated, versioned workspace. It is ordinary Rust on
Axum, so an `axum::Router` still mounts in it
([Axum and SQLx escape hatches](https://rullst.github.io/Rullst/book/axum-sqlx-migration.html)).

How it compares with Loco, Topcoat and Laravel for Rust: [what comes in the box](#compare).

## ⚡ Rullst in 30 seconds

With Rust installed ([rustup.rs](https://rustup.rs/)):

```bash
cargo install cargo-rullst --version =13.1.0-rc.1 --locked
cargo rullst new my_app    # choose the Blank, API or SaaS starter
cd my_app
cargo rullst dev           # rebuilds and restarts every time you save
```
