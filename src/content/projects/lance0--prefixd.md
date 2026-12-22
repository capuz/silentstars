---
repo: "lance0/prefixd"
name: "prefixd"
description: "BGP FlowSpec policy daemon for automated DDoS mitigation"
readmeQualityOk: true
url: "https://github.com/lance0/prefixd"
homepage: "https://prefixd.io"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
topics: ["bgp", "ddos", "ddos-mitigation", "fastnetmon", "flowspec", "gobgp", "netops", "network-automation", "rust", "rtbh"]
stars: 93
forks: 5
openIssues: 0
closedIssues: 11
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-01-16T15:13:44Z"
lastCommitAt: "2026-12-22T10:20:34Z"
lastReleaseAt: "2026-02-22T04:58:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 46
maintainers: ["lance0"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad00951043145825308e84371b6d49f5e35d60a7affb655faab85599103ad020/lance0/prefixd"
fundingLinks: ["KO_FI:https://ko-fi.com/lance0"]
---

# prefixd

**Turn DDoS detector signals into guarded BGP FlowSpec mitigations.**

Detectors post attack events over HTTP. prefixd maps the target to your
inventory, picks a playbook, checks guardrails, and asks a separate BGP speaker
to announce a FlowSpec rule with a mandatory TTL. No detector speaks BGP.

[Documentation](https://github.com/lance0/prefixd/blob/HEAD/docs/README.md) · [Quickstart](https://github.com/lance0/prefixd/blob/HEAD/docs/tutorials/quickstart.md) ·
[Cookbook](https://github.com/lance0/prefixd/blob/HEAD/docs/cookbook/README.md) · [Releases](https://github.com/lance0/prefixd/releases)

> **Preferred speaker: [rustbgpd](https://github.com/lance0/rustbgpd)**, "an
> API-first BGP daemon in Rust for route servers, route reflectors, and network
> automation." prefixd drives it over gRPC, and the `rustbgpd` Compose profile
> is the default path. GoBGP stays maintained and selectable.
> [Why rustbgpd](#pairs-with-rustbgpd)
