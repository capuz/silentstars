---
repo: "vcarus/volto"
name: "volto"
description: "A MASQUE proxy server in Rust: TCP and UDP tunnels over one HTTP/3 connection, for Surge's masque policy and sing-box's HTTP/3 http outbound."
readmeQualityOk: true
url: "https://github.com/vcarus/volto"
homepage: "https://vcarus.github.io/volto/"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["http3", "masque", "quinn", "rfc9114", "udp-proxy", "connect-udp", "rfc9298", "quic", "sing-box", "surge"]
stars: 18
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-08-14T05:42:52Z"
lastCommitAt: "2026-12-04T19:48:28Z"
lastReleaseAt: "2026-08-17T03:36:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 49
maintainers: ["vcarus", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1333836681/48f3b62d-3175-4e45-b7d2-78a58aedf391"
---

# volto

**A MASQUE proxy server in Rust: TCP and UDP tunnels over one HTTP/3 connection, for [Surge](https://nssurge.com)'s `masque` policy and [sing-box](https://sing-box.sagernet.org)'s HTTP/3 `http` outbound.**

[How it works](#how-it-works) · [Clients](#clients) · [Deploy](#deploy) · [Documentation](#documentation)

---

volto terminates TLS, speaks HTTP/3 to the client, and carries TCP through classic CONNECT (RFC 9114 §4.4) and UDP through CONNECT-UDP (RFC 9298). Both matter: a server that only speaks CONNECT-UDP carries almost none of an ordinary client's traffic. It runs unattended on a small Linux host, ships as a static binary, and installs, updates and rolls back with the scripts in `script/`.

## How it works

A client opens one QUIC connection to volto and sends an HTTP/3 request for each tunnel. The `:protocol` pseudo-header picks the tunnel kind:
