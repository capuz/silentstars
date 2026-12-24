---
repo: "majorsilence/majorsilence.crystal"
name: "majorsilence.crystal"
description: "reverse engineer crystal reports rpt file format"
readmeQualityOk: true
url: "https://github.com/majorsilence/majorsilence.crystal"
homepage: "https://majorsilence.github.io/majorsilence.crystal/"
language: "C#"
languages: ["C#"]
languagePcts: [99]
stars: 10
forks: 3
openIssues: 7
closedIssues: 36
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-06-19T22:18:26Z"
lastCommitAt: "2026-12-24T12:34:49Z"
lastReleaseAt: "2026-12-17T18:17:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 63
maintainers: ["majorsilence"]
openGraphImageUrl: "https://opengraph.githubassets.com/0950964f9127e4554b7502ffd850693ebdacc124fc56e38be2f6face17c4719c/majorsilence/majorsilence.crystal"
---

# Majorsilence.Crystal

A .NET library for reading Crystal Reports `.rpt` files and converting them to
SSRS RDL without requiring the SAP Crystal Reports runtime or SDK.

## Overview

Crystal Reports `.rpt` files use a proprietary binary format (OLE Compound
Document containing a TSLV stream). This library reads that format to extract
report structure, fields, formulas, groups, and layout, then generates SSRS 2005
RDL XML that can be loaded by SQL Server Reporting Services or Majorsilence
Reporting, and can render a report with data you push to PDF, CSV, Excel or RTF.

## Status

The current release is **v0.9.0**, on Majorsilence.Reporting 27.0.0-alpha.24. Releases
and what changed in each are in [CHANGELOG.md](https://github.com/majorsilence/majorsilence.crystal/blob/HEAD/CHANGELOG.md).

Fidelity is measured, not judged by eye: a report is rendered by Crystal and by this
library from the same data, and the score is the share of inked pixels on page 1 that line
up between the two ("ink agreement", 0 to 100).
