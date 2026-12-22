---
repo: "ncsa/pqsee"
name: "pqsee"
description: "This repository contains data and source code for processing Zeek compressed logs (DNSSEC, SSH, SSL)"
readmeQualityOk: true
url: "https://github.com/ncsa/pqsee"
homepage: "https://pqsee.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["cryptocurrency", "cryptography", "cryptography-algorithms", "quantum-algorithms", "quantum-computing", "quantum-information", "quantum-physics"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 7
recentReleases: 10
createdAt: "2025-10-14T16:15:26Z"
lastCommitAt: "2026-12-22T20:13:27Z"
lastReleaseAt: "2026-12-14T09:05:59Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 100
undervaluedScore: 90
maintainers: ["pmcao", "NikoAnita"]
openGraphImageUrl: "https://opengraph.githubassets.com/71467bb14f5c7585be231f969a983891b8df8eaed50d4846f482c7a309c1cafd/ncsa/pqsee"
---

PQSee<br>
  Measure PQC adoption on your network

**PQSee** is a free, open-source tool that identifies and measures the use of post-quantum cryptography (PQC) in network traffic. It analyzes existing Zeek logs, packet capture files (PCAPs), or live network traffic across TLS, SSH, DNSSEC and X.509 certificates. Its [catalog](https://github.com/ncsa/pqsee/blob/HEAD/CATALOG.md) has 937 PQC identifiers, 124 of them for [sovereign PQC](https://github.com/ncsa/pqsee/blob/HEAD/CATALOG.md#sovereign-pqc-signatures), the algorithms of national programs. PQSee runs on Linux servers, Windows, macOS, FreeBSD, and [OpenWrt and Ubiquiti routers](https://github.com/ncsa/pqsee/blob/HEAD/docs/ROUTERS.md).

It helps network operators and security teams answer four questions:
- **Discovery:** Which post-quantum and hybrid cryptographic algorithms are present on my network?
- **Adoption:** What percentage of observed TLS and SSH connections use post-quantum or hybrid key exchange?
- **Deployment:** Which algorithms are advertised by clients and which are actually negotiated?
- **Migration:** How is PQC adoption on my network changing over time?
