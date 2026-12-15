---
repo: "ncsa/pqsee"
name: "pqsee"
description: "This repository contains data and source code for processing Zeek compressed logs (SSH, SSL)"
readmeQualityOk: true
url: "https://github.com/ncsa/pqsee"
homepage: "https://pqsee.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
stars: 6
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 7
recentReleases: 10
createdAt: "2025-10-14T16:15:26Z"
lastCommitAt: "2026-12-15T23:39:24Z"
lastReleaseAt: "2026-12-14T09:05:59Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 100
undervaluedScore: 91
maintainers: ["pmcao", "NikoAnita", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d32004a107a430efb457e319c322ff1c07c6af0f405f1e3317d59096d7377067/ncsa/pqsee"
---

PQSee<br>
  Measure PQC adoption on your network

**PQSee** is a free, open-source tool that identifies and measures the use of post-quantum cryptography (PQC) in network traffic. It analyzes existing Zeek logs, packet capture files (PCAPs), or live network traffic across TLS, SSH, DNSSEC and X.509 certificates.

It helps network operators and security teams answer four questions:
- **Discovery:** Which post-quantum and hybrid cryptographic algorithms are present on my network?
- **Adoption:** What percentage of observed TLS and SSH connections use post-quantum or hybrid key exchange?
- **Deployment:** Which algorithms are advertised by clients and which are actually negotiated?
- **Migration:** How is PQC adoption on my network changing over time?

Use PQSee to build a network-based cryptographic inventory, establish a migration baseline and track progress toward post-quantum readiness.

PQSee supports three ways to analyze network traffic.
