---
repo: "NatVanG/fab-inspector"
name: "fab-inspector"
description: "Deterministic rules-based testing for Microsoft Fabric in the age of AI."
readmeQualityOk: true
url: "https://github.com/NatVanG/fab-inspector"
language: "C#"
languages: ["C#"]
languagePcts: [96]
topics: ["microsoftfabric", "powerbi", "powerbi-report", "powerbi-visuals"]
stars: 95
forks: 13
openIssues: 6
closedIssues: 3
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2024-07-11T12:36:14Z"
lastCommitAt: "2026-11-29T12:26:46Z"
lastReleaseAt: "2025-06-11T16:10:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 36
maintainers: ["NatVanG", "Copilot", "kerski"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/827325842/e2559395-7430-42de-a1b0-f9778e1a9810"
discussionCount: 4
---

# Fab Inspector

## Deterministic rules-based testing for Microsoft Fabric in the age of AI

Meet Ric, the Fab Inspector.

## Note

This is a community project that is not supported by Microsoft.

Please note that when testing Power BI reports, Fab Inspector can only read the enhanced report metadata format (PBIR), not the PBIR-legacy format. Use PBIP or `{my-report}.Report` folders as input, not PBIX files.

## What It Does

Fab Inspector validates Fabric artifacts with declarative JSON rules. You can run the same rules:

- Locally against checked-out Fabric item definitions
  - *To test Power BI reports, use PBIP or `{my-report}.Report` folders. For other Fabric items, use the standard folder structure with a `.platform` file and artifact definitions.*
- In CI/CD pipelines (ADO or GitHub log formats)
- Against published Fabric workspace items with authentication 

Beyond artifact structure, Fab Inspector can also inspect:
