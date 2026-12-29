---
repo: "LYUml/building-services-bim-agent"
name: "building-services-bim-agent"
description: "Building Services BIM Agent"
readmeQualityOk: true
url: "https://github.com/LYUml/building-services-bim-agent"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 22
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-11-07T19:31:25Z"
lastCommitAt: "2026-12-29T13:38:01Z"
lastReleaseAt: "2026-12-09T18:40:00Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 43
maintainers: ["LYUml"]
openGraphImageUrl: "https://opengraph.githubassets.com/c65105d5d7ea9f54d1d67dc629cc3d6892712812175496a967b8aea5e957b7e5/LYUml/building-services-bim-agent"
---

# Building Services BIM Agent

I built this becuz my BIM course made me draw BIM models by hand and I hated it.

## Capabilities

- Reads the project brief and drawings, then flags missing dimensions and design assumptions.
- Runs building services calculations for HVAC, electrical, lighting, water and energy.
- Creates editable models and sheets, tracks revisions and checks the drawings against the calculations.

## Inputs and outputs

### Inputs

- Project brief and design criteria
- Reference floor plans or an existing building model
- Equipment specifications and calculation inputs for the selected system

### Outputs

Depending on the workflow, BSA produces:

- Editable BIM models (RVT or IFC) or CAD drawings (DWG)
- Drawing sheets for review (PDF)
- Calculation results and equipment schedules
- Verification records with outstanding review items

## Architecture

Codex starts with a Skill and calls BSA through MCP or the CLI. Both entry
points use the same engineering code. A saved plan names tasks and source files.
The host supplies the installed software and selects approved providers.
