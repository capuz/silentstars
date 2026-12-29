---
repo: "openDECTcell/opendectcell"
name: "opendectcell"
description: "Open DECT base station for OpenWrt on FRITZ!Box hardware: DECT stack, SIP bridge and LuCI app"
readmeQualityOk: true
url: "https://github.com/openDECTcell/opendectcell"
language: "C"
languages: ["C"]
languagePcts: [82]
topics: ["ai-generated", "cat-iq", "dect", "fritzbox", "gap", "openwrt", "sip", "voip", "dect-base"]
stars: 70
forks: 14
openIssues: 14
closedIssues: 13
watchers: 1
contributors: 5
recentReleases: 1
createdAt: "2026-11-08T15:44:25Z"
lastCommitAt: "2026-12-29T11:28:05Z"
lastReleaseAt: "2026-11-08T17:01:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 32
maintainers: ["ctandi", "3Il1aN", "OKDaG"]
openGraphImageUrl: "https://opengraph.githubassets.com/7c65b88b069eb03c66b6ede6d3685f0e19531923190097a0d2a6176e75655f6d/openDECTcell/opendectcell"
---

# openDECTcell

**An open-source DECT base station for FRITZ!Box routers running OpenWrt.**

Many FRITZ!Boxes have a DECT base station built in, for cordless phones. Once
you install OpenWrt on such a box, that base station goes silent: its software
is part of AVM's closed firmware. openDECTcell brings it back, as free software.
Register your DECT handsets with the box, connect them to a SIP account, and
make phone calls, in HD voice and encrypted, configured in OpenWrt's web
interface.

> **Status: early, but it makes real phone calls.** On a FRITZ!Box 7520 and a 7412,
> Gigaset handsets register, ring, and call out and in over SIP, alone or as cells of a
> controller. Some comfort features are still missing. See [what works and what doesn't](https://github.com/openDECTcell/opendectcell/blob/HEAD/docs/status.md).
