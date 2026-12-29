---
repo: "AndreZiviani/odi-ui"
name: "odi-ui"
description: "Web configuration UI for the ODI DFP-34X-2C2 GPON SFP ONU (Realtek RTL9601D)"
readmeQualityOk: true
url: "https://github.com/AndreZiviani/odi-ui"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [59]
stars: 5
forks: 7
openIssues: 0
closedIssues: 13
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2026-09-09T17:15:08Z"
lastCommitAt: "2026-12-29T15:46:08Z"
lastReleaseAt: "2026-09-29T11:46:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 100
undervaluedScore: 69
maintainers: ["AndreZiviani"]
openGraphImageUrl: "https://opengraph.githubassets.com/d883b3e9c893997cd5ec6daed5d3364e071a5c71e04ad495b192d37f6ad95d55/AndreZiviani/odi-ui"
---

# odi-ui

A web configuration UI for the **ODI DFP-34X-2C2** GPON SFP ONU stick
(Realtek RTL9601D, RLX5281, big-endian MIPS). It builds `confd`: a small,
freestanding daemon plus a static JS/HTML page, driven by a data-driven schema
rather than hand-written handlers, so adding a configuration key is a data
change, not a new C handler or a reflash.

Part of [odi-oss](https://github.com/AndreZiviani/odi-oss), the open firmware
project for this stick.

## What it does

- **Status** — the receive and transmit levels on the class B+ window, with
  the margin to each edge; ONU state, alarms, forwarding rates, learned MAC
  addresses.
- **Config** — the keys the image reads, on subtabs by what they are for
  (Line, VLAN, ONU identity, Network, Services), each labelled with what
  applying a change costs; the stock-only keys, read-only.
- **OMCI** — what the OLT actually provisioned, in sentences, and the raw MIB
  underneath it.
- **System** — both firmware partitions and what each one holds, image upload
  and write, one-shot trial boot; credentials and SSH keys; backup, restore,
  reset; kernel log and ping.
