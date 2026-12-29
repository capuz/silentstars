---
repo: "iobroker-community-adapters/ioBroker.radar2"
name: "ioBroker.radar2"
description: "ioBroker adapter to scan for IP or bluetooth devices and some other"
readmeQualityOk: true
url: "https://github.com/iobroker-community-adapters/ioBroker.radar2"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [73, 26]
topics: ["iobroker-adapter", "ipv4", "ipv56", "ping", "radar", "bluetooth", "bluetooth-low-energy"]
stars: 12
forks: 13
openIssues: 1
closedIssues: 141
watchers: 4
contributors: 15
recentReleases: 1
createdAt: "2019-02-07T15:14:23Z"
lastCommitAt: "2026-12-29T17:49:23Z"
lastReleaseAt: "2026-12-29T15:38:33Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 97
undervaluedScore: 84
maintainers: ["Voodoo2man", "dependabot[bot]", "mcm1957"]
openGraphImageUrl: "https://opengraph.githubassets.com/3634d5799bbb10583a125f28f999babe75f1990a3892548db7150286dee6b2fc/iobroker-community-adapters/ioBroker.radar2"
---

# Radar2 – network and Bluetooth presence detection

**Version:**

**Tests:**

## What Radar2 does

Radar2 monitors whether devices and services are reachable from your ioBroker host. Use it for presence detection, network monitoring and simple availability checks.

| Feature | What it monitors |
| --- | --- |
| Network presence | IP addresses, hostnames and MAC addresses (IPv4/IPv6 ping, IPv4 ARP and DHCP observations) |
| Bluetooth presence | Bluetooth Low Energy (BLE) and classic Bluetooth, depending on platform and hardware |
| Website monitoring | HTTP(S) availability |
| Additional services | External IP address, [UWZ weather warnings](https://www.unwetterzentrale.de/), [ECB exchange rates](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) and compatible HP printer ink levels |

## Requirements

- Node.js **22.19.0 or newer**
- js-controller **7.2.5 or newer**
- Admin **8.3.5 or newer**
- Network access and a supported Bluetooth controller only if you use the corresponding monitoring method.
