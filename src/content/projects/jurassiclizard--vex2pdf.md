---
repo: "jurassicLizard/vex2pdf"
name: "vex2pdf"
description: "-- Mirror to : https://gitlab.com/jurassicLizard/vex2pdf -- Convert CycloneDX JSON or XML docs to PDF reports. Was designed to work for VEX reports but can also generate PDFs for standard BoMs."
readmeQualityOk: true
url: "https://github.com/jurassicLizard/vex2pdf"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["cyclonedx", "pdf-generation", "rust", "security-tools", "vex", "vulnerability", "vulnerability-management"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2025-04-22T15:45:43Z"
lastCommitAt: "2026-12-29T13:48:03Z"
lastReleaseAt: "2025-06-11T13:37:33Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 65
undervaluedScore: 42
maintainers: ["jurassicLizard"]
openGraphImageUrl: "https://opengraph.githubassets.com/a5478672c8b4e8706d32b8176f41a4ba2374875bacbbfb1063062da16ae585e8/jurassicLizard/vex2pdf"
---

# CycloneDX (VEX/VDR/(S)BoM) to PDF Converter

A command-line tool that converts CycloneDX (VEX/VDR/(S)BoM) documents in JSON or XML into
human-readable PDF reports. Point it at a file or a directory and it renders vulnerabilities,
analysis states, components and document metadata into one PDF per input document.

CycloneDX **1.3 to 1.7** is supported, and each document is read as the version it declares. Fields that
are new in 1.6 and 1.7 are accepted but not shown in the report yet — see
[Supported Versions](#supported-versions).

## Quick Start

```bash
cargo install vex2pdf          # or grab a binary from the releases page

vex2pdf                        # convert every CycloneDX file in the current directory
vex2pdf my-bom.json            # convert one file
vex2pdf ./boms/ -d ./reports/  # convert a directory into another directory
```

Each input produces a PDF of the same name next to it, or in `--output-dir` if given. No configuration
file, no fonts to install, no network access.
