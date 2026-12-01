---
repo: "WarrenBrowse/warrenguard"
name: "warrenguard"
description: "Generic VPN-over-QUIC engine (AGPL-3.0), the data-plane behind Warren VPN"
readmeQualityOk: true
url: "https://github.com/WarrenBrowse/warrenguard"
homepage: "https://warren.ro"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["privacy", "quic", "rust", "tunnel", "vpn"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-19T21:41:11Z"
lastCommitAt: "2026-12-01T21:14:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 51
maintainers: ["poka-IT"]
openGraphImageUrl: "https://opengraph.githubassets.com/9edf67649efb5f1d9a2f06d59d7d3ce18d314de876c253cea4f2813ec62da364/WarrenBrowse/warrenguard"
---

# WarrenGuard

A generic **VPN-over-QUIC engine**: the data-plane building block behind the
[Warren](https://warren.ro) VPN, carved out to stand on its own. Like
WireGuard's kernel module, it is the reusable primitive; a deployer brings their
own control-plane (admission, accounting, discovery) on top.

Licensed **AGPL-3.0-or-later**.

## What it is

- A raw-public-key (RFC 7250) TLS 1.3 handshake over QUIC: the exit identity is
  SNI-pinned; the client authenticates in-band (no TLS client certificate, to
  avoid an active-probing tell).
- An RFC 9221 datagram tunnel plane (`10.66.0.0/16`), single- and multi-hop.
- HPKE-sealed multi-hop sessions (a blind relay between client and exit).
- DAITA traffic-analysis defenses tied to the QUIC datagram pump.
- Cross-OS TUN, NAT-PMP port-forwarding, an OS killswitch, an eDNS proxy.
- The Warren obfuscation profile (Initial-packet split, padded first datagram).
