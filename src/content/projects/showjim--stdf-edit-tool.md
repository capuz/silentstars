---
repo: "showjim/STDF-Edit-Tool"
name: "STDF-Edit-Tool"
description: "Offline STDF V4/V4-2007.1 viewer and safe note editor. Filter failed tests and edit DTR/descriptions in a new copy."
readmeQualityOk: true
url: "https://github.com/showjim/STDF-Edit-Tool"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 18
forks: 2
openIssues: 0
closedIssues: 1
watchers: 5
contributors: 1
recentReleases: 4
createdAt: "2020-08-06T02:30:09Z"
lastCommitAt: "2026-12-27T15:26:39Z"
lastReleaseAt: "2026-12-27T09:20:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 71
maintainers: ["showjim"]
openGraphImageUrl: "https://opengraph.githubassets.com/10c36c1e08c39b740d62c6869ef895217cd8a4964b94b9fc5eaf03749aa5982a/showjim/STDF-Edit-Tool"
---

**English** | [简体中文](https://github.com/showjim/STDF-Edit-Tool/blob/HEAD/README_zh.md)
# STDF Edit Tool

Inspect STDF V4 and V4-2007.1 files offline. Find failed tests and edit
notes in a **new copy**. The original stays read-only.

*Synthetic example: test 1100 passed on site 1 and failed on site 2.*

## Start on Windows

**Portable ZIP:** [Download V0.7.0 for Windows x64](https://github.com/showjim/STDF-Edit-Tool/releases/download/V0.7.0/STDF-Edit-Tool-V0.7.0-win64.zip).
Extract the whole folder and run `STDF-Edit-Tool.exe`. Keep `_internal`
beside it. No Python installation needed.

**From source:** Run in PowerShell with Python 3.11 or newer:

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install .
.\.venv\Scripts\stdf-edit-tool.exe
```

## Inspect and search

1. `Ctrl+O` opens `.std`, `.stdf` or `.gz`. Select a record to inspect its fields.
2. `Ctrl+G` jumps to an original record number, even when filtered.
3. `Ctrl+F` searches values. Enable **Include field names** to find names like `SITE_NUM`.

Hover over **Type** or **Count** in the left sidebar to see a record's full
name and purpose. Unrecognized types show `REC_TYP` and `REC_SUB` instead.
