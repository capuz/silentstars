---
repo: "takehaya/Vinbero"
name: "Vinbero"
description: "A complete subset of SRv6 local function & transit written in XDP and TC"
readmeQualityOk: true
url: "https://github.com/takehaya/Vinbero"
language: "Go"
languages: ["Go"]
languagePcts: [91]
stars: 20
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-05T09:43:45Z"
lastCommitAt: "2026-12-22T10:37:02Z"
lastReleaseAt: "2026-07-12T18:19:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 61
maintainers: ["takehaya"]
openGraphImageUrl: "https://opengraph.githubassets.com/ed76b5b28eda0ddd24685de20ee14d595e7eadc8abbb59044ef48590d7dd2a55/takehaya/Vinbero"
---

# Vinbero
Vinbero is a very fast high-performance SRv6 implementation.

The [previous implementation](
https://github.com/takehaya/Vinbero-legacy/tree/master) has become outdated, so we decided to reimplement it with a new codebase.

## Highlights

- **eBPF/XDP + TC fast path** — kernel-resident packet forwarding, the only open-source SRv6 stack that does EVPN L2VPN on eBPF.
- **In-process BGP** — GoBGP v4 inside `vinberod`, no sidecar. VPNv4/VPNv6, EVPN (SRv6), MUP, SR Policy.
- **Unified VRF binding** — one `vbctl vrf-bgp bind --rt FAMILY:RT:DIRECTION` drives import/export policy and auto-advertise across every AF.
- **Interop tested** — SRv6 L3VPN (including uSID), ECMP and SR Policy against FRR in CI; EVPN and MUP scenarios run Vinbero to Vinbero. See `examples/interop-clab/scenarios/`.
- **Custom XDP plugins** — reserved tail-call slots, runtime register via `vinbero plugin`. SDK in `sdk/`.
- **Control-plane plugins** — dynamically load WASM routing logic without rebuilding or restarting `vinberod`; shared Go controllers can also run through a statically linked native backend.
