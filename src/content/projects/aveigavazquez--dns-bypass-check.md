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
stars: 22
forks: 1
openIssues: 0
closedIssues: 47
watchers: 0
contributors: 3
recentReleases: 5
createdAt: "2026-12-12T12:24:06Z"
lastCommitAt: "2026-12-26T20:48:45Z"
lastReleaseAt: "2026-12-26T20:40:02Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 50
maintainers: ["aveigavazquez", "kanalia7355", "bmacdermott"]
openGraphImageUrl: "https://opengraph.githubassets.com/305535cbf8e5bf0a1661677787522c676bfa37b986ce83bc28771aa668b2956f/aveigavazquez/dns-bypass-check"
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

## Quick start

On the Pi-hole machine, download the
[latest release](https://github.com/aveigavazquez/dns-bypass-check/releases/latest)
for your system (`linux_arm64` on a 64-bit Raspberry Pi OS), then:

```
tar xzf dns-bypass-check_*_linux_arm64.tar.gz
cd dns-bypass-check_*_linux_arm64
sudo ./dns-bypass-check
```

It only reads, and changes nothing. It also works
[without `sudo`](#usage), with less certainty in checks 1 to 3. On another
computer, or if you run more than one Pi-hole, list the addresses of all of
them: `-pihole 192.168.1.2,fd00::2`. Other systems are under
[Install](#install).
