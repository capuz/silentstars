---
repo: "Polycentric-Labs/evidentia"
name: "evidentia"
description: "Open-source Python GRC tool: gap analysis, AI risk statements, OSCAL-first compliance automation. Enterprise-grade evidence integrity (Sigstore + GPG + DSSE), CycloneDX SBOM, PyPI Trusted Publisher OIDC + PEP 740 attestations."
readmeQualityOk: true
url: "https://github.com/Polycentric-Labs/evidentia"
homepage: "https://docs.evidentiagrc.com/"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [76, 23]
topics: ["compliance", "gap-analysis", "grc", "nist", "oscal", "pydantic", "python", "risk-management", "soc2"]
stars: 11
forks: 1
openIssues: 5
closedIssues: 23
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-04-16T14:21:00Z"
lastCommitAt: "2026-12-29T16:44:18Z"
lastReleaseAt: "2026-04-22T00:35:19Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 92
undervaluedScore: 59
maintainers: ["allenfbyrd", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1212583206/08dde08f-700a-4e74-a35e-1636ca0a92b9"
---

Apache-2.0 · Python 3.12+

---

## What is Evidentia?

Evidentia analyzes evidence against ingested NIST OSCAL catalogs. Its Python library, CLI and REST API emit OSCAL Assessment Results, SARIF for CI gates, OCSF Compliance + Detection Findings for SIEMs, and CycloneDX VEX for supply-chain workflows.

For compliance engineers, GRC teams and CISOs:

- Ship audit-grade evidence with cryptographic provenance (Sigstore + PEP 740 + SLSA Provenance v1).
- Map controls across **107 bundled catalogs**.
- Drive AI agents (Claude Desktop, Claude Code, Copilot CLI) deterministically via MCP tools with signed output envelopes.

## Install

```bash
pip install evidentia
```

With the web console and REST API, the MCP server, and the drivers of all collectors:

```bash
pip install 'evidentia[gui,mcp]' 'evidentia-collectors[all]'
```

Container: `docker pull ghcr.io/polycentric-labs/evidentia:v0.14.0`
(cosign keyless OIDC + SLSA Provenance v1).

[Getting Started](https://github.com/Polycentric-Labs/evidentia/wiki/Getting-Started) covers air-gapped install, virtualenv setup and all extras.
