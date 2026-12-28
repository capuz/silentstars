---
repo: "AnkRoot/Print-Service-Core"
name: "Print-Service-Core"
description: "Cross-platform print service core"
originalDescription: "跨平台打印服务核心"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/AnkRoot/Print-Service-Core"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 337
forks: 106
openIssues: 0
closedIssues: 0
watchers: 6
contributors: 1
recentReleases: 0
createdAt: "2025-12-29T17:20:03Z"
lastCommitAt: "2026-12-28T13:33:38Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 17
maintainers: ["AnkRoot"]
openGraphImageUrl: "https://opengraph.githubassets.com/7d176fd0de59e8e2577434e84dcdfedd07b553330182b8e4239c9bd17aaf16fd/AnkRoot/Print-Service-Core"
---

# Print Service Core

Print Service Core exposes the local print backend as a standard IPP Printer endpoint and hands PDF jobs to the local CUPS or Windows Print Spooler. Clients can use IPP to query printers and jobs, submit PDFs, read status, and cancel jobs.

## Scope

- Target platforms are CUPS on Linux and macOS, and Windows Print Spooler. Actual availability depends on the target host's print backend, drivers, and permissions.
- The IPP job document format is `application/pdf`.
- Suited to exposing an existing print queue on one host to standard IPP clients.
- Multi-node print networks, node discovery, remote authorization, and cross-node job status still require separately determined deployment topology and protocols.

## Installation

Use the distribution directory that matches your operating system. It contains the following files:

- Linux/macOS: `print-service-core`
- Windows: `print-service-core.exe`
- Configuration template: `print-service-core.json`
- Platform installation materials: `packaging/`

How to obtain the distribution directory: [to be added]

Platform installation steps:
