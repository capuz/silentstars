---
repo: "JarryShaw/PyPCAPKit"
name: "PyPCAPKit"
description: "Python-based Comprehensive Network Packet Analysis Library"
readmeQualityOk: true
url: "https://github.com/JarryShaw/PyPCAPKit"
homepage: "https://jarryshaw.github.io/PyPCAPKit/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["computer-networking", "pcap-analyzer", "pcap-parser", "network", "network-security", "network-tools", "packet-analyser", "packet-analysis", "packet-analyzer", "packet-crafting"]
stars: 275
forks: 39
openIssues: 85
closedIssues: 1644
watchers: 11
contributors: 5
recentReleases: 0
createdAt: "2017-11-07T05:41:56Z"
lastCommitAt: "2026-12-17T05:33:45Z"
lastReleaseAt: "2019-03-07T11:47:57Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 99
undervaluedScore: 41
maintainers: ["JarryShaw", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/45e14c989a115d36d38ccd10d8c4f0e43f49657a3f341724de1da6b2ae4e4ba9/JarryShaw/PyPCAPKit"
fundingLinks: ["GITHUB:https://github.com/JarryShaw", "PATREON:https://patreon.com/jarryshaw", "TIDELIFT:https://tidelift.com/funding/github/pypi/pypcapkit"]
discussionCount: 20
---

# PyPCAPKit -- Comprehensive Network Packet Analysis Library

> For technical and maintenance information, see the
> **[Official Documentation](https://jarryshaw.github.io/PyPCAPKit/)**.

PyPCAPKit is an open-source Python library for parsing, constructing and analysing
network packets and [PCAP](https://en.wikipedia.org/wiki/Pcap) files, with
[DictDumper](https://github.com/JarryShaw/DictDumper) as its output dumper.

Compared with [Scapy](https://scapy.net), [DPKT](https://dpkt.readthedocs.io) and
[PyShark](https://kiminewt.github.io/pyshark), `pcapkit` reports more detail about each
packet through a more *Pythonic* interface. Where that depth is not needed, the same
interface drives those tools as third-party extraction engines.

Requires **Python 3.8** or later. CI supports 3.11 to 3.15, and tests the end-of-life
3.8 to 3.10 without letting a failure block anything. Their warnings and failures are
reported in the [CI reports](https://github.com/JarryShaw/PyPCAPKit/discussions/categories/ci-reports)
discussions.
