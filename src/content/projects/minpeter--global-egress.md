---
repo: "minpeter/global-egress"
name: "global-egress"
description: "One internal proxy endpoint, thousands of rotating exit IPs — Mullvad, WireGuard, external SOCKS5, and embedded Tor in a single binary."
readmeQualityOk: true
url: "https://github.com/minpeter/global-egress"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["egress", "http-proxy", "ip-rotation", "mullvad", "proxy", "socks5", "tor", "wireguard"]
stars: 37
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 4
createdAt: "2026-07-27T21:47:18Z"
lastCommitAt: "2026-12-20T09:36:53Z"
lastReleaseAt: "2026-12-13T09:47:19Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 85
undervaluedScore: 39
maintainers: ["minpeter", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bb0426ba6cf1975b1746701fe1e3051214fca2d03d311b396695eb3ff63020ed/minpeter/global-egress"
---

# global-egress

**Maximize your egress IP pool from a single binary.** Combine Mullvad
(`relay-socks` / WireGuard), NordVPN or any WireGuard catalog (`gotatun` +
`smoltcp`), external authenticated SOCKS5 gateways, and **embedded Tor
(`arti-client`)** behind one unified internal SOCKS5 + HTTP proxy and Control API.

Clients pick a provider, country, city, sticky session, unique-IP batch, or
report a blocked IP and get rotated — all through the proxy username or the
control API. Every provider declares its exact capability matrix at
`GET /v1/providers`, so heterogeneous IP sources compose cleanly without forcing
lowest-common-denominator guarantees.
