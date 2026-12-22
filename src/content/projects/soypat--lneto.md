---
repo: "soypat/lneto"
name: "lneto"
description: "Low-level networking. HTTP/TCP/IP/Ethernet/RMII/MDIO/UDP/NTP/DHCP/DNS blabla. Runs on a couple kB of RAM"
readmeQualityOk: true
url: "https://github.com/soypat/lneto"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["dhcp", "dns", "ethernet", "http", "ip", "net", "networking", "ntp", "tcp", "udp"]
stars: 208
forks: 22
openIssues: 17
closedIssues: 45
watchers: 7
contributors: 14
recentReleases: 1
createdAt: "2024-12-23T21:37:45Z"
lastCommitAt: "2026-12-22T19:52:53Z"
lastReleaseAt: "2026-10-14T18:50:24Z"
status: "thriving"
tags: []
healthScore: 92
undervaluedScore: 40
maintainers: ["soypat", "MDr164", "kaatinga"]
openGraphImageUrl: "https://opengraph.githubassets.com/33be31aae15f719af31d81dac7623db56f01c49f48dde2ef3b391415cff26e14/soypat/lneto"
discussionCount: 8
---

# lneto

Low-level networking operations.

`lneto` is pronounced "L-net-oh", a.k.a. "El Neto"; a.k.a. "Don Networkio"; a.k.a "Neto, connector of worlds".

## Features
`lneto` provides the following features:
- Zero Operating System required. ***Zero***. All protocols (including TCP, excepting NTP) are time-independent.
    - Explicit HAL needed. Lneto performs no `time.Sleep` nor `time.Now` calls unless configured by user.
    - Zero scheduling required. No goroutines/channels use in Lneto. Can be run in event loop.
- Heapless packet processing
    - [`httpraw`](https://github.com/soypat/lneto/tree/main/http/httpraw) is likely the most performant HTTP/1.1 processing package in the Go ecosystem. Based on [`fasthttp`](https://github.com/valyala/fasthttp) but simpler and more thoughtful memory use.
    - [`httφ`](https://github.com/soypat/lneto/tree/main/http/httphi) - Heapless HTTP router and zero-copy response writing with Go's standard library API.
- Lean memory footprint
    - HTTP header struct is 80 bytes with no runtime usage nor heap usage other than buffer
    - Entire Ethernet+IPv4+UDP+DHCP+DNS+NTP stack in ~2kB RAM.
- Empty go.mod file.
