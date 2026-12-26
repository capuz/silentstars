---
repo: "librespeed/speedtest-cli-rust"
name: "speedtest-cli-rust"
description: "LibreSpeed command line interface written in Rust — a port of librespeed/speedtest-cli"
readmeQualityOk: true
url: "https://github.com/librespeed/speedtest-cli-rust"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 7
forks: 1
openIssues: 1
closedIssues: 8
watchers: 0
contributors: 5
recentReleases: 1
createdAt: "2026-08-06T14:55:45Z"
lastCommitAt: "2026-12-26T10:30:18Z"
lastReleaseAt: "2026-11-06T07:27:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 56
maintainers: ["BKPepe", "dependabot[bot]", "adolfintel"]
openGraphImageUrl: "https://opengraph.githubassets.com/60a6509b338e3c6bf9eb263fb4dcf34143ce1af40370b8f3ef6f4dd99b16c810/librespeed/speedtest-cli-rust"
---

# librespeed-cli (Rust)

Command line client for [LibreSpeed](https://github.com/librespeed/speedtest),
a Rust port of the Go [librespeed-cli](https://github.com/librespeed/speedtest-cli)
([issue #105](https://github.com/librespeed/speedtest-cli/issues/105)).

- Same protocol, options and output formats as the Go client.
- Works against any LibreSpeed backend, [Go](https://github.com/librespeed/speedtest-go)
  or [Rust](https://github.com/librespeed/speedtest-rust).
- Runs where Go does not, such as the 32-bit PowerPC in Turris 1.x routers.

## Install

| Where | How |
| --- | --- |
| OpenWrt | `apk add librespeed-cli-rust`, on 24.10 `opkg install librespeed-cli-rust` |
| Cargo | `cargo install --locked librespeed-cli` |
| Linux binaries | [Releases](https://github.com/librespeed/speedtest-cli-rust/releases) for x86_64, aarch64, armv7 and arm (musl) |
| From source | `cargo build --release`, the binary is `target/release/librespeed-cli` |
