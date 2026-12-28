---
repo: "datadrivenconstruction/OpenConstructionEstimate-DDC-CWICR"
name: "OpenConstructionEstimate-DDC-CWICR"
description: "Open multilingual construction cost database for AI Agents - 55K+ work items, 27K+ resources, 30 regions. Semantic search via Qdrant vector DB"
readmeQualityOk: true
url: "https://github.com/datadrivenconstruction/OpenConstructionEstimate-DDC-CWICR"
homepage: "https://datadrivenconstruction.io/"
language: "HTML"
languages: ["HTML"]
languagePcts: [93]
topics: ["bim", "cad", "construction", "cost-estimation", "dwg", "estimation", "ifc", "n8n", "pipeline", "qdrant"]
stars: 321
forks: 75
openIssues: 1
closedIssues: 0
watchers: 9
contributors: 2
recentReleases: 0
createdAt: "2025-12-09T06:19:41Z"
lastCommitAt: "2026-12-28T12:13:15Z"
lastReleaseAt: "2026-08-21T19:22:00Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 45
undervaluedScore: 16
maintainers: ["datadrivenconstruction"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1112816497/9a474bb6-dab3-46e7-bffa-5c791510a1ab"
---

+ Pipelines n8n for calculating estimates based on descriptions, photos, and CAD (BIM)</h3>

&nbsp;

---

  AI-powered photo / PDF / CAD takeoff, 4D/5D planning, dashboards - all running on
  the 30-track CWICR cost data below.

  &nbsp;
  &nbsp;

### Get up and running in 30 seconds

```bash
pip install --upgrade openconstructionerp
openestimate                      # opens the desktop app at http://localhost:8080
```

The app launches with the **30 CWICR country tracks pre-installed** - start a new
project, pick a region, and the BoQ editor instantly suggests rates from
`ddc_de_berlin`, `ddc_au_sydney`, `ddc_hr_zagreb`, etc. with proper localised
prices and translated work descriptions.

### Feature previews

  Snap a site photo, GPT-4 Vision builds a BoQ
  Excel-like editor backed by 55 K rates × 30 tracks
  Auto-extract quantities from architectural PDFs
  Tasks linked to IFC objects, costs flow to dashboards

  &nbsp;
  &nbsp;

---

 DataDrivenConstruction clients and users

---

## Repository structure

The repository is organised by source country. Each top-level folder is one
national cost base, named Region-Country-System, so it is clear what is where.
