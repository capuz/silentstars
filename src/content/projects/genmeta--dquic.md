---
repo: "genmeta/dquic"
name: "dquic"
description: "An IETF quic transport protocol implemented natively using async Rust"
readmeQualityOk: true
url: "https://github.com/genmeta/dquic"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["decentralized", "infrastructure", "network", "p2p", "quic"]
stars: 288
forks: 26
openIssues: 7
closedIssues: 19
watchers: 5
contributors: 13
recentReleases: 0
createdAt: "2024-06-21T08:44:29Z"
lastCommitAt: "2026-12-29T08:07:49Z"
lastReleaseAt: "2026-06-15T03:56:53Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 94
undervaluedScore: 37
maintainers: ["huster-zhangpeng", "metah3m", "enezmeric"]
openGraphImageUrl: "https://opengraph.githubassets.com/538882815043f225379f30f9359f50daf71fb297fc065a7e4ed646f898506804/genmeta/dquic"
discussionCount: 4
---

**English** | [简体中文](https://github.com/genmeta/dquic/blob/HEAD/README_CN.md)

[the release guide](https://github.com/genmeta/dquic/blob/HEAD/RELEASING.md) for crate versions and the publication procedure.

**Is the Internet really interconnected?** At the data-link layer, many paths exist between any two endpoints; at the transport layer, it is not quite so — not all such paths are traversable, leaving the Internet only partially interconnected.
Reachability is predicated on listening for inbound connections — a capability the architecture has systematically reserved for servers alone.
If two phones cannot open a channel without some server in between, the architecture hardly deserves to be called an "inter" network.

Most clients reside in private networks and have no public IP address on which to listen.
Yet what is rarely noted is that such clients, simply by pairing with a public delegate endpoint, can gain the capability to listen as well.
The result is that the network address is no longer the endpoint's IP address alone: it is a compound endpoint address that contains the private endpoint's publicly mapped address and the address of its public delegate endpoint.
