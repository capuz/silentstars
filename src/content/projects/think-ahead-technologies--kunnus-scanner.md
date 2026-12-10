---
repo: "think-ahead-technologies/kunnus-scanner"
name: "kunnus-scanner"
description: "SBOM generator written in Go. Create EU-CRA compliant SBOMs for every ecosystem"
readmeQualityOk: true
url: "https://github.com/think-ahead-technologies/kunnus-scanner"
homepage: "https://kunnus.tech/docs/scanner"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["cyber-resilience-act", "sbom-generator", "vulnerability-detection", "bsi", "cyclonedx", "embedded", "sbom"]
stars: 17
forks: 1
openIssues: 4
closedIssues: 4
watchers: 0
contributors: 18
recentReleases: 0
createdAt: "2026-02-23T17:49:05Z"
lastCommitAt: "2026-12-10T15:55:41Z"
lastReleaseAt: "2026-08-21T11:38:35Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 85
undervaluedScore: 53
maintainers: ["Heckinator", "waldemar-kindler", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a694be28fdc74ad6a4d691103e5e8d8d44666e91d30c8d9f6cec682efe559872/think-ahead-technologies/kunnus-scanner"
discussionCount: 2
---

# kunnus-scanner

**Open-source SBOM generation for manufacturers who need to know what software runs on their machines.**

Starting December 11, 2027, the [EU Cyber Resilience Act (CRA)](https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act) requires manufacturers of products with digital elements to provide a Software Bill of Materials (SBOM) — a complete, machine-readable inventory of all software components in the product. This applies to every product newly placed on the market after that date: CNC machines with embedded IPCs, IoT gateways, AGVs, packaging lines with web dashboards — if it contains software, you need an SBOM.

kunnus-scanner generates that SBOM. No installer, no cloud connection, no account required. It runs on Windows, Linux, and macOS, detects installed software down to individual libraries and version numbers, and outputs standard-compliant CycloneDX 1.6 files. It is built on Google's [osv-scalibr](https://github.com/google/osv-scalibr) and supports a broad set of language ecosystems and OS-level package detection.
