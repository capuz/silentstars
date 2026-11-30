---
repo: "fast/logforth"
name: "logforth"
description: "A versatile and extensible logging implementation."
readmeQualityOk: true
url: "https://github.com/fast/logforth"
homepage: "https://docs.rs/logforth/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["logging", "rust"]
stars: 243
forks: 37
openIssues: 3
closedIssues: 60
watchers: 2
contributors: 19
recentReleases: 0
createdAt: "2024-08-01T03:38:22Z"
lastCommitAt: "2026-11-30T12:35:48Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 91
undervaluedScore: 42
maintainers: ["tisonkun", "dependabot[bot]", "Xuanwo"]
openGraphImageUrl: "https://opengraph.githubassets.com/3f33d5701155adeb90d5e0a016a6d534f781255e70d256f1fcdee2b7a169213d/fast/logforth"
discussionCount: 3
---

# Logforth

[crates-badge]: https://img.shields.io/crates/v/logforth.svg
[crates-url]: https://crates.io/crates/logforth
[docs-badge]: https://docs.rs/logforth/badge.svg
[msrv-badge]: https://img.shields.io/badge/MSRV-1.91-green?logo=rust
[docs-url]: https://docs.rs/logforth/0.30.1/logforth/
[license-badge]: https://img.shields.io/crates/l/logforth
[license-url]: LICENSE
[actions-badge]: https://github.com/fast/logforth/workflows/CI/badge.svg
[actions-url]: https://github.com/fast/logforth/actions?query=workflow%3ACI

Logforth is a structured logging framework for Rust built around composable logger pipelines.

A logger pipeline consists of one or more dispatches, each of which filters, enriches, and routes log records to one or more appenders. The same call site can send terse alerts to the terminal, detailed JSON lines to rotated files, and structured events to telemetry backends like OpenTelemetry without duplicating logging code.

Loggers are ordinary values rather than a mandatory global singleton. Applications and libraries can pass separate `Logger` instances to subsystems or tests, or install one globally to collect [`log`] records from the wider Rust ecosystem.
