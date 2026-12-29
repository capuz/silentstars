---
repo: "moq-dev/kodecs"
name: "kodecs"
description: "Media crates for Rust that are useful without MoQ"
readmeQualityOk: true
url: "https://github.com/moq-dev/kodecs"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
stars: 8
forks: 12
openIssues: 8
closedIssues: 178
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2026-11-29T05:13:56Z"
lastCommitAt: "2026-12-29T13:18:55Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 99
undervaluedScore: 67
maintainers: ["kixelated", "moq-bot[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/715e62518e06c6dbaf443335bf998bdda5ab92a8805a5a2ae5580eaf46efbdb8/moq-dev/kodecs"
---

# kodecs

Rust codecs, media protocols and Linux device APIs. Each crate works independently of [MoQ](https://github.com/moq-dev/moq).

- **H.264** — clean-room Rust under MIT or Apache-2.0. Decode as fragments of a NAL unit arrive, down to the last complete macroblock. Rattle proves the decoded picture buffer, the CABAC engine's register transitions, and the motion compensation kernels. Verus proves parser bounds. The decoder matches [99/99 in-scope ITU-T H.264.1 streams](https://github.com/moq-dev/kodecs/blob/HEAD/kodecs-h264-harness/tests/conformance.rs) bit for bit. In the same harness, OpenH264 [fails 43 streams](https://github.com/moq-dev/kodecs/blob/HEAD/kodecs-h264-reference/tests/conformance.rs) and differs from FFmpeg on [9 of 10 High-profile 1080p captures](https://github.com/moq-dev/kodecs/blob/HEAD/kodecs-h264-reference/tests/clips.rs).
- **Opus** — a port of scalar libopus 1.6.1, all of it in Rattle, which proves that no input panics or reads out of bounds. Only the [private translation](https://github.com/moq-dev/kodecs/blob/HEAD/kodecs-opus/README.md#verification-and-scope) uses `unsafe`.
