---
repo: "iblamemateus/basedrecon"
name: "basedrecon"
description: "a powerful toolkit for reconnaissance on individuals and corporations"
readmeQualityOk: true
url: "https://github.com/iblamemateus/basedrecon"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
topics: ["attack-surface", "osint", "osint-framework", "osint-tool", "osint-toolkit", "red-team", "ruby", "ruby-framework", "securty-tools", "information-gathering"]
stars: 18
forks: 5
openIssues: 4
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 2
createdAt: "2026-11-01T20:48:36Z"
lastCommitAt: "2026-12-14T19:54:01Z"
lastReleaseAt: "2026-12-13T17:46:54Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 68
undervaluedScore: 40
maintainers: ["iblamemateus", "Changsheng0727", "fred-vu"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ac255a6cb4a2ebfeb8d51e2691e58eff027ad8247987087e96cf292cbf85019/iblamemateus/basedrecon"
---

---

## Overview

**BasedRecon** is a Ruby-based OSINT and digital forensics toolkit for analysts and security researchers. Its **16 modules** cover identity, business records, network infrastructure, web inspection, and local file metadata.

Use the **Visual HUD** for a menu-driven interface or open **BSRConsole** for an interactive command-line interface.

[Quick Module Guide](#quick-module-guide)

## Installation & Dependencies

### Core Requirements

- **Ruby** 3.0 or later and **Bundler** (`gem install bundler`)
- **Linux**, **macOS**, or **Windows**
- An internet connection for setup and features that use online sources

### Setup

```bash
git clone https://github.com/iblamemateus/basedrecon.git
cd basedrecon
ruby install.rb (for automatic install)
```

The installer can install system dependencies.

### External Dependencies

| Dependency | Purpose |
| :--- | :--- |
| `exiftool` | Reads metadata from supported local files in **File Metadata**. |
| `nmap` | Optional network inspection integration. |
| `holehe` | Optional email footprint integration. A result alone does not verify account ownership or activity. |
