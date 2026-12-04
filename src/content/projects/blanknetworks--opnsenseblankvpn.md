---
repo: "BlankNetworks/OPNSenseBlankVPN"
name: "OPNSenseBlankVPN"
description: "Blank VPN & Proxy for OPNsense: network VPN/proxy routing, inline Local and Tailscale device server selection, Multi-Path, ISP fallback, kill switches, SS/SSR and Xray REALITY imports, core updates, signed releases, and SSH install."
readmeQualityOk: true
url: "https://github.com/BlankNetworks/OPNSenseBlankVPN"
homepage: "https://github.com/BlankNetworks/OPNSenseBlankVPN#simple-ssh-install"
language: "PHP"
languages: ["PHP", "JavaScript"]
languagePcts: [65, 23]
topics: ["freebsd", "mullvad", "opnsense", "policy-routing", "proxy", "tailscale", "vpn", "wireguard"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-12T14:28:05Z"
lastCommitAt: "2026-12-04T19:58:10Z"
lastReleaseAt: "2026-11-12T23:33:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 57
maintainers: ["BlankNetworks", "skaterjuice"]
openGraphImageUrl: "https://opengraph.githubassets.com/a9760f7864d361fc80029e54386ba3012efc2be2d578190e7bf90ad7e26a1dc3/BlankNetworks/OPNSenseBlankVPN"
---

# Blank VPN & Proxy

Blank VPN & Proxy is an OPNsense plug-in that routes selected devices and services through WireGuard, OpenVPN gateways, Tor, or proxy servers. Choose an exit, assign it in Local Network or Tailscale Network, and use your existing OPNsense login to manage it. Multi-Path can send different destinations through different exits.

[Install or upgrade](#install-or-upgrade) · [Screenshots](#screenshots) · [Routing privacy and verification limits](https://github.com/BlankNetworks/OPNSenseBlankVPN/blob/HEAD/docs/SECURITY_AND_PRIVACY.md) · [Release readiness audit](https://github.com/BlankNetworks/OPNSenseBlankVPN/blob/HEAD/docs/RELEASE_READINESS.md)

## Compatibility

Blank VPN & Proxy builds separate packages for OPNsense Community Edition 25.7.x, 26.1.x, and 26.7.x. The router must have a matching FreeBSD package ABI, standard WebGUI process mode, WireGuard, and Dnsmasq. Choose the package for the exact OPNsense series and architecture shown by `opnsense-version -a` and `pkg config ABI`.
