---
repo: "Ganatra-Ruchir/DataVault"
name: "DataVault"
description: "Privacy-First Data Intelligence Platform | Behavioral Analytics | DLP & Insider Threat Detection | CVE Intelligence | GDPR/CCPA Compliance | Built with Vue.js, FastAPI, PostgreSQL, Elasticsearch"
readmeQualityOk: true
url: "https://github.com/Ganatra-Ruchir/DataVault"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [62, 38]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-11-30T00:27:06Z"
lastCommitAt: "2026-12-02T09:23:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 56
maintainers: ["Ganatra-Ruchir"]
openGraphImageUrl: "https://opengraph.githubassets.com/5ebf54469db56dae35b47c709c0329dd0c351190d8ffb3daa21b2901f2fc37b1/Ganatra-Ruchir/DataVault"
---

# DataVault — Local data quality auditor

A privacy-first, dependency-free CSV quality workspace. The initial implementation deliberately focuses on measurable data-quality checks instead of claiming an unbuilt enterprise security platform.

## Run
```sh
python -m http.server 8000
```
Open http://localhost:8000 in a modern browser. Choose a comma-separated CSV with a header, or use the included synthetic sample.

## Features
- Exact duplicate-record counts, excluding malformed-width records.
- Missing-cell and column-completeness summaries; whitespace-only cells count as missing, zero does not.
- Filter columns by missing values, header problems or any issue; sort by missing count or coverage without changing the overall audit or full JSON export.
- Configurable dataset acceptance criteria: minimum cell completeness, maximum duplicate rows and maximum malformed rows. Header problems always fail their own check. Results are explicit pass, fail or insufficient evidence; thresholds are editable suggestions, not standards. The exported audit remains aggregate-only and independent of acceptance settings.
- Malformed-width rows, blank headers and case-insensitive duplicate headers.
