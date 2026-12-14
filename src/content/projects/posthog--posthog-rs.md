---
repo: "PostHog/posthog-rs"
name: "posthog-rs"
description: "Official PostHog Rust SDK"
readmeQualityOk: true
url: "https://github.com/PostHog/posthog-rs"
homepage: "https://posthog.com/docs/libraries/rust"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["posthog", "rust", "sdk"]
stars: 63
forks: 54
openIssues: 6
closedIssues: 27
watchers: 3
contributors: 62
recentReleases: 0
createdAt: "2021-04-28T19:04:47Z"
lastCommitAt: "2026-12-14T09:43:31Z"
lastReleaseAt: "2026-05-01T20:43:06Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 95
undervaluedScore: 60
maintainers: ["releaser-posthog-rs[bot]", "marandaneto", "dustinbyrne"]
openGraphImageUrl: "https://opengraph.githubassets.com/43691247a0370c42e97eff471cc89332ee2ac013d62fa580d355c26f9d3f26ae/PostHog/posthog-rs"
---

# PostHog Rust

The official Rust SDK for [PostHog](https://posthog.com), published as [`posthog`](https://crates.io/crates/posthog) starting with 1.0. The [`posthog-rs`](https://crates.io/crates/posthog-rs) package remains available as a compatibility crate that re-exports `posthog`. See the main [PostHog docs](https://posthog.com/docs) for more information.

Upgrading from a 0.x release? Read the [1.0 migration guide](https://github.com/PostHog/posthog-rs/blob/HEAD/docs/migration-0.x-to-1.0.md).

SDK usage examples and code snippets live in the official documentation so they stay up to date.

## Documentation

- [Rust library docs](https://posthog.com/docs/libraries/rust)
- Stateful application client (`stateful` feature): local anonymous identity, identify, alias and reset, opt-in/opt-out consent, registered properties and groups, sessions (automatic or manual, optionally persisted), feature flags (cached and persisted reads, bootstrap, preload/reload, listeners, person and group targeting), capture/screen, native hooks and persistent delivery.
