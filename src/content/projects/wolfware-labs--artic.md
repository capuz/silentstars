---
repo: "wolfware-labs/artic"
name: "artic"
description: "Cross-platform UI framework for Rust with XAML views and one GPU renderer for desktop and mobile"
readmeQualityOk: true
url: "https://github.com/wolfware-labs/artic"
homepage: "https://artic.rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["cross-platform", "desktop", "gui", "mobile", "rust", "ui-framework", "vello", "wgpu", "xaml"]
stars: 10
forks: 0
openIssues: 187
closedIssues: 108
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-23T23:30:57Z"
lastCommitAt: "2026-12-29T22:52:02Z"
status: "thriving"
tags: ["solo_builder", "under_pressure"]
healthScore: 86
undervaluedScore: 44
maintainers: ["santoro-mariano", "dependabot[bot]", "code-coverage-agent[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c573acb0c485bc7dbee71c03d90dbccad5ecfe6333c85a2912ddf8ed8de359a/wolfware-labs/artic"
discussionCount: 0
---

# artic

A cross-platform UI framework for Rust. Views are written in a UI language, XAML for now, all logic is Rust, and one scene model draws the same pixels on Windows, macOS, Linux, iOS, Android and the web (in browsers without WebGPU, a WebGL2 renderer draws it within the golden tests' tolerance).

## Goals

- Views use XAML syntax (a defined subset of MS-XAML 2012) with CSS-like style selectors.
- The design follows Rust, not a class hierarchy: controls are structs composed from shared state, nodes live in a tree and are referenced by id, and values convert through `FromStr` and `TryFrom` by default.
- Bindings are typed and checked at compile time. There is no runtime reflection.
- Release builds compile XAML to plain Rust in `build.rs`, so there is no parsing at startup. Hot reload, behind the facade's `xaml-hot-reload` feature, watches the app's views folder and loads each view saved there again while the app runs, in debug builds only.
- Signals propagate every change. View-models and `{Binding}` are built on them.
- `vello` draws every platform: on `wgpu`, or on `vello_gpu`'s WebGL2 backend in browsers without WebGPU.
