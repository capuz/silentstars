---
repo: "AjayBThorat-20/devcompass"
name: "devcompass"
description: "CLI dependency health checker for Node.js/npm: CVE scanning (OSV + NVD), license conflicts, unused deps, safe auto-fix with rollback, and optional AI-powered recommendations. Free complement to npm audit & Dependabot."
readmeQualityOk: true
url: "https://github.com/AjayBThorat-20/devcompass"
homepage: "https://devcompass.ajaythorat.com"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [92]
topics: ["ai-powered", "cli-tool", "cve-scanner", "dependabot-alternative", "dependency-management", "developer-tools", "javascript", "license-checker", "nodejs", "npm-audit-alternative"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-20T12:06:26Z"
lastCommitAt: "2026-12-13T19:23:43Z"
lastReleaseAt: "2026-04-04T11:46:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 66
undervaluedScore: 57
maintainers: ["AjayBThorat-20"]
openGraphImageUrl: "https://opengraph.githubassets.com/eb05032a187b6a9cfc43cd2d0796e663377c011fe29a7318b8652beb0a91fa72/AjayBThorat-20/devcompass"
---

# 🧭 DevCompass

Check packages BEFORE you install (`devcompass check`), prove which vulnerabilities your source code actually reaches (`devcompass reachability`), expose dependency security tools to AI coding agents over MCP (`devcompass mcp`), and audit `npm`, `pnpm`, `yarn`, and `bun` trees for known vulnerabilities (OSV, npm audit, CISA KEV, EPSS), supply-chain risks, risky licenses, unused code, and outdated packages — with SARIF/CycloneDX+VEX/SPDX export, a GitHub Action CI gate, and verified auto-fix.

`npm audit` and Dependabot are already in your workflow — DevCompass isn't trying to replace them. It adds license-conflict detection, unused-dependency detection, a historical health score, and safe auto-fix with automatic backup, in one local CLI with no GitHub integration required.

## Requirements

Node.js 20.19+ or 22.12+ (DevCompass `require()`s ESM-only dependencies such as `open` and `knip`, which need the built-in `require(esm)` support those versions added; Node 21 and 22.0–22.11 aren't supported). Whole-tree dependency graphs support `package-lock.json` (including npm workspaces), `pnpm-lock.yaml`, `yarn.lock` (v1 & Berry), and text `bun.lock` (see Limitations).
