---
repo: "praetorian-inc/nerva"
name: "nerva"
description: "Fast service fingerprinting CLI for 170+ protocols (TCP/UDP/SCTP) - built by Praetorian"
readmeQualityOk: true
url: "https://github.com/praetorian-inc/nerva"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["cli-tool", "go-library", "network-scanner", "pentesting", "port-scanner", "protocol-detection", "reconnaissance", "security-tool", "service-discovery", "service-fingerprinting"]
stars: 405
forks: 61
openIssues: 8
closedIssues: 7
watchers: 4
contributors: 45
recentReleases: 0
createdAt: "2026-01-25T00:48:54Z"
lastCommitAt: "2026-12-29T17:50:53Z"
lastReleaseAt: "2026-06-02T23:54:15Z"
status: "thriving"
tags: []
healthScore: 86
undervaluedScore: 30
maintainers: ["nsportsman", "hunterverhelst", "UNC1739"]
openGraphImageUrl: "https://opengraph.githubassets.com/9712074141d72704e0f116a8dd2651e17abccc27e3b0779fe6d7073229dd77ab/praetorian-inc/nerva"
---

Nerva

> **High-performance service fingerprinting written in Go.** Identify 170+ network protocols across TCP, UDP, and SCTP transports with rich metadata extraction.

Nerva rapidly detects and identifies services running on open network ports. Use it alongside port scanners like [Naabu](https://github.com/projectdiscovery/naabu) to fingerprint discovered services, or integrate it into your security pipelines for automated reconnaissance.

## Features

- **170+ Protocol Plugins** — Databases, remote access, web services, messaging, industrial, and telecom protocols
- **76 HTTP Fingerprinters** — Detect web technologies including firewalls, databases, AI/LLM servers, and more
- **Security Misconfiguration Detection** — Identify common security issues like unauthenticated APIs and cleartext protocols (`--misconfigs`)
- **Multi-Transport Support** — TCP (default), UDP (`--udp`), and SCTP (`--sctp`, Linux only)
- **Proxy Support** — Route scanning traffic transparently through SOCKS5 or HTTP proxies with configurable DNS resolution
- **Rich Metadata** — Extract versions, configurations, and security-relevant details from each service
- **Fast Mode** — Scan only default ports for…
