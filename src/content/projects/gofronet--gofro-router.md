---
repo: "gofronet/gofro-router"
name: "gofro-router"
description: "VPN router building software"
originalDescription: "ПО для создания VPN роутера"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/gofronet/gofro-router"
homepage: "http://wifi.gofro.net"
language: "Rust"
languages: ["Rust", "Shell"]
languagePcts: [53, 28]
topics: ["russia", "rust", "svelte", "router", "vpn", "vpn-client", "vpn-manager", "vpn-server", "wireguard"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-08-23T16:29:11Z"
lastCommitAt: "2026-12-22T10:39:16Z"
lastReleaseAt: "2026-08-26T22:04:22Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 24
maintainers: ["gofroshka", "06ED"]
openGraphImageUrl: "https://opengraph.githubassets.com/2b370c7437e39df74df35bb4103a73de5dd3726e3f28991f5e71fccaeb8d825b/gofronet/gofro-router"
---

Connect a TV, console, phone or laptop without VPN apps on each device.

## VPN on OpenWrt

**Gofro Router** adds VPN to the main router running OpenWrt 25.12;
a separate router behind a home DHCP uplink also works. OpenWrt continues to
manage PPPoE/DHCP, credentials, MTU, LAN, DHCP, Wi-Fi and LuCI.
Gofro does not create a separate Wi-Fi network and does not change these settings.

**[Gofro Core](https://github.com/gofronet/gofro-router/blob/HEAD/deploy/core/README.md)** connects the router to your VPS directly
over TLS 1.3. This transport requires packages with `gofro-core` on both sides
starting from version `0.6.0`. The `Latest` links install the latest published
release. Before migrating, check the router and VPS versions.
[Check the line before installation](https://github.com/gofronet/gofro-router/blob/HEAD/deploy/core/README.md#проверка-линии-до-установки)
can be done without switching routes.
