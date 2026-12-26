---
repo: "lance0/rustbgpd"
name: "rustbgpd"
description: "An API-first BGP daemon in Rust for programmable route-server and control-plane use cases"
readmeQualityOk: true
url: "https://github.com/lance0/rustbgpd"
homepage: "https://rbgp.rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
topics: ["bgp", "grpc", "networking", "route-server", "rust", "bgp-daemon", "bmp", "flowspec", "mrt", "network-automation"]
stars: 68
forks: 5
openIssues: 0
closedIssues: 42
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-02-27T13:35:52Z"
lastCommitAt: "2026-12-26T12:02:25Z"
lastReleaseAt: "2026-04-30T20:01:31Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 100
undervaluedScore: 46
maintainers: ["lance0", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c42d245e3ca6549f9e9773c303e30d427d9de3337bb3e4a69711f0d816bbc45/lance0/rustbgpd"
fundingLinks: ["GITHUB:https://github.com/lance0", "KO_FI:https://ko-fi.com/lance0"]
---

# rustbgpd

**An API-first BGP daemon in Rust for route servers, route reflectors, and network automation.**

Manage peers, apply policy, and inject routes through gRPC or the `rbgp` CLI.
Inspect unicast route decisions from the live RIB, test policies before applying
them, and stream routing events to your own tools.

[Documentation](https://github.com/lance0/rustbgpd/blob/HEAD/docs/README.md) · [Install](#install) ·
[Releases](https://github.com/lance0/rustbgpd/releases) · [Website](https://rbgp.rs)

**Stability:** inventoried route-server, route-reflector, and scoped FlowSpec
controller surfaces have a [narrow v1 compatibility contract](https://github.com/lance0/rustbgpd/blob/HEAD/docs/reference/v1-stable-contract.md),
with release baseline v0.90.3. The project remains alpha overall; unlisted surfaces,
EVPN outside scoped Types 1–5 reflection, and Linux dataplane features are
outside that promise.
[Stability and compatibility](https://github.com/lance0/rustbgpd/blob/HEAD/docs/reference/stability.md) explains the boundaries.
