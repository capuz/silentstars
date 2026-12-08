---
repo: "Praxis1071/netfather"
name: "netfather"
description: "NetFather is a read-only Linux desktop app for live monitoring of devices visible on the local network."
readmeQualityOk: true
url: "https://github.com/Praxis1071/netfather"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-24T11:29:56Z"
lastCommitAt: "2026-12-08T13:41:20Z"
lastReleaseAt: "2026-09-03T14:04:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 46
maintainers: ["Praxis1071"]
openGraphImageUrl: "https://opengraph.githubassets.com/fcf84fb0c21fa7f5f546f9d482ef759f639fd47e25c4054f43fb354223ab291a/Praxis1071/netfather"
---

# NetFather

NetFather is a read-only Linux desktop app for live monitoring of devices visible on the local network. It uses GTK4, Libadwaita and Linux rtnetlink.

The gateway is shown at the center of a simple, animated network map, with observed devices around it. NetFather does not scan ports, capture traffic, block devices or change network settings.

> **Discovery note:** Starting Live Monitor combines Linux rtnetlink ARP/NDP neighbor observation with bounded IPv4 ICMP probing, link-local IPv6 ICMPv6 multicast, mDNS/DNS-SD over IPv4 and IPv6, plus SSDP/UPnP and WS-Discovery over both IPv4 and IPv6. It does not use raw sockets, require root, or scan ports. mDNS A/AAAA records can also provide a local hostname for a uniquely matched device. Devices that suppress ICMP/multicast or do not advertise services can still remain undiscovered; a timeout alone never means a device is offline.

## Requirements

- Linux
- Python 3.12 or newer
- GTK4 and Libadwaita
- PyGObject

Install the system dependencies:

**Arch Linux / CachyOS**
```bash
sudo pacman -S --needed python gtk4 libadwaita python-gobject
```
