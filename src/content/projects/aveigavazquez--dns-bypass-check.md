---
repo: "aveigavazquez/dns-bypass-check"
name: "dns-bypass-check"
description: "Pi-hole not blocking ads on Android, smart TVs or some devices? Detects every way your network lets devices bypass Pi-hole (IPv6, DHCP, hardcoded DNS, DNS over TLS/HTTPS) and tells you how to fix each one."
readmeQualityOk: true
url: "https://github.com/aveigavazquez/dns-bypass-check"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["dns", "golang", "homelab", "ipv6", "network-security", "pi-hole", "adblock", "dhcp", "dns-over-tls", "pihole"]
stars: 17
forks: 1
openIssues: 12
closedIssues: 18
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-12-12T12:24:06Z"
lastCommitAt: "2026-12-14T19:52:32Z"
lastReleaseAt: "2026-12-13T19:14:22Z"
status: "newborn"
tags: ["hidden_gem", "under_pressure"]
healthScore: 92
undervaluedScore: 39
maintainers: ["aveigavazquez", "kanalia7355"]
openGraphImageUrl: "https://opengraph.githubassets.com/92dc1852c9e29be6e64e1f6f8fbc0de8b98c7f39a4a70477ebb02fe6e0acae3d/aveigavazquez/dns-bypass-check"
---

# dns-bypass-check

**Is Pi-hole not blocking ads on some of your devices?** Ads still showing on
your Android phone, smart TV or Chromecast, queries missing from Pi-hole's
log, or Pi-hole working on IPv4 but not with IPv6? Then something on your
network is letting devices use another DNS server and **bypass Pi-hole**.

`dns-bypass-check` runs eight read-only checks on your network, finds each
way around Pi-hole, and tells you **why** it is open and **how to close it**.

> Early version: tested on a few home networks so far. Reports of wrong
> results are very welcome.

## How devices get around Pi-hole

```mermaid
flowchart LR
    dev["Phones, TVs,<br/>laptops"]
    pihole["Pi-hole"]
    up["Upstream DNS"]
    other["Another DNS server<br/>router, ISP, 8.8.8.8"]
    pub["Public resolvers<br/>8.8.8.8, 1.1.1.1, 9.9.9.9 ..."]
    dev ==>|"the path you want"| pihole --> up
    dev -.->|"1, 2, 3: handed out by<br/>IPv6 RA, DHCPv6 or DHCP"| other
    dev -.->|"4, 5, 6: hardcoded DNS,<br/>DNS over TLS or HTTPS"| pub
    linkStyle 0 stroke:#3fb950,stroke-width:3px
    linkStyle 2,3 stroke:#e5534b,stroke-width:2px
```
