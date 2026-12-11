---
repo: "scionproto-contrib/csnet"
name: "csnet"
description: "SCION end-host stack in C"
readmeQualityOk: true
url: "https://github.com/scionproto-contrib/csnet"
homepage: "https://scionproto-contrib.github.io/csnet/"
language: "C"
languages: ["C"]
languagePcts: [95]
topics: ["scion"]
stars: 6
forks: 3
openIssues: 3
closedIssues: 37
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2025-03-20T13:21:45Z"
lastCommitAt: "2026-12-11T19:53:07Z"
lastReleaseAt: "2025-08-04T00:14:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 86
maintainers: ["gabfec"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ecc196ca5af6e7acaa11302d2843bf2b363ac1e3e3f05c8405337c7acbdd2ec/scionproto-contrib/csnet"
---

# csnet

csnet is a C application programming library for communicating over a SCION network. More information about SCION can be
found [here](https://docs.scion.org/en/latest/overview.html). csnet exposes
a [BSD-socket-like](https://en.wikipedia.org/wiki/Berkeley_sockets) API to send and receive
SCION packets. csnet provides similar functionalities
to [snet (Go)](https://pkg.go.dev/github.com/scionproto/scion/pkg/snet), [PAN (Go)](https://pkg.go.dev/github.com/netsec-ethz/scion-apps/pkg/pan), [JPAN (Java)](https://github.com/scionproto-contrib/jpan)
and
[scion-rs (Rust)](https://github.com/MystenLabs/scion-rs).

### Feature Summary:

- Linux, MacOS and ESP32 support
- UDP over SCION
- QUIC over SCION (optional library, also on the ESP32), see [docs/quic.md](https://github.com/scionproto-contrib/csnet/blob/HEAD/docs/quic.md)
- SCMP (ICMP for SCION)
- Explicit SCION path selection
- Path selection policies
- Automatic DNS-based end-host bootstrapping
- SCION ping and traceroute tools
