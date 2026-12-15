---
repo: "Eyevinn/mp2ts-tools"
name: "mp2ts-tools"
description: "Tools for MPEG-2 TS including a perfect loop"
readmeQualityOk: true
url: "https://github.com/Eyevinn/mp2ts-tools"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["avc", "mpeg-ts", "nalu", "timing", "hevc", "h264", "h265", "pps", "sei", "sps"]
stars: 20
forks: 1
openIssues: 0
closedIssues: 8
watchers: 1
contributors: 3
recentReleases: 3
createdAt: "2024-01-13T08:32:12Z"
lastCommitAt: "2026-12-15T15:09:44Z"
lastReleaseAt: "2026-12-15T15:10:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 63
maintainers: ["tobbee"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/742744979/58f1062e-c2b6-4050-9abd-0977f725eee1"
---

# mp2ts-tools - A collection of tools for MPEG-2 TS

MPEG-2 Transport Stream is a very wide spread format for transporting media.

This repo provides some tools to facilitate analysis and extraction of
data from MPEG-2 TS streams.

## Tools

### Input: transport streams and captures

`mp2ts-info`, `mp2ts-nallister`, `mp2ts-pslister`, `mp2ts-extract`, `mp2ts-pidfilter`,
`mp2ts-timeshift` and `mp2ts-loop` read a transport stream from a file or from stdin (`-`). They also read a network capture of a stream sent
over UDP, with or without RTP, as tcpdump and Wireshark write it: a pcap or pcapng file, which is
told by how it starts. No capture library is needed, and a capture can be piped in:

```sh
tcpdump -i eth0 -U -w - udp port 5000 | mp2ts-info -text -duration 10s -
```

A capture may hold several UDP flows. The first one that carries TS is read, and `-flow` chooses
another by where it is sent: `-flow 239.1.1.1:5000`, `-flow 239.1.1.1` or `-flow 5000`.
`mp2ts-info` lists the flows of a capture. Ethernet (with VLAN tags), Linux cooked, loopback and
raw IP captures are read, with IPv4 and IPv6. Datagrams that were sent as IP fragments are not put
together.
