---
repo: "smallnest/goscapy"
name: "goscapy"
description: "A Go port of python Scapy network library"
readmeQualityOk: true
url: "https://github.com/smallnest/goscapy"
homepage: "https://goscapy.rpcx.io/"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["network", "network-programming", "packet-capture", "packet-sniffer", "scapy", "tcp-ip"]
stars: 38
forks: 4
openIssues: 0
closedIssues: 126
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-05-18T08:22:55Z"
lastCommitAt: "2026-12-27T16:44:29Z"
lastReleaseAt: "2026-05-24T07:53:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 23
maintainers: ["smallnest"]
openGraphImageUrl: "https://opengraph.githubassets.com/ab55dc2d63480cc0313c2463fc20dcbb561f227cb0d4b7fab5e9db106f5aad0a/smallnest/goscapy"
---

# goscapy

A pure Go library for crafting, dissecting, sending, receiving, and sniffing network packets. goscapy provides a small root-package API for common tasks, plus complete protocol builders and lower-level packages when you need them.

## Features

- **Unified Root API** — compose layers with `goscapy.New`, parse with `Parse`/`ParseAs`, and read typed fields with `Field[T]`
- **Full Builder API** — fluent method chaining, one-line shortcuts, and 100+ protocol layer definitions
- **Validation** — check required conditional fields and MAC/IPv4/IPv6 encoding with `pkt.Validate()`
- **Send & Receive** — configure one exchange and call `FirstResponse` or `Responses`; L2 and L3 raw sockets
- **Packet Sniffing** — iterate synchronously with range-over-func, or use callback, channel, and `Capture` APIs
- **Offline Sniffing** — replay pcap/pcapng files with the same iterator and filter pipeline
- **Fragmentation** — `Fragment`/`Fragment6` split large packets into IPv4/IPv6 fragments
- **Answering Machine** — sniff→match→reply framework for service emulation and honeypots
- **Debug & Introspection** — `Hexdump`, `Show2` (rebuild-and-display), `Ls`/`FieldNames`, JSON export,…
