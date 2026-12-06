---
repo: "Roman-Prishchep/rvt-shared-param-swapper"
name: "rvt-shared-param-swapper"
description: "Swap Shared Parameter GUIDs, names, descriptions, schedules & tags directly in Revit 2020–2027 (.rvt/.rte/.rfa) binaries — no Revit, no plugins, portable single .exe."
readmeQualityOk: true
url: "https://github.com/Roman-Prishchep/rvt-shared-param-swapper"
language: "C#"
languages: ["C#"]
languagePcts: [99]
topics: ["aec", "autodesk-revit", "bim", "binary-patching", "csharp", "dotnet", "ole2", "open-source", "reverse-engineering", "revit"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-12-01T22:16:55Z"
lastCommitAt: "2026-12-06T12:23:44Z"
lastReleaseAt: "2026-12-06T12:25:35Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 24
maintainers: ["Roman-Prishchep"]
openGraphImageUrl: "https://opengraph.githubassets.com/ceb5dcdbc025981948145ab9c4ed71543ba6de0de4a6fa05cba5cd255c2f37cb/Roman-Prishchep/rvt-shared-param-swapper"
discussionCount: 0
---

**English** | [Русский](https://github.com/Roman-Prishchep/rvt-shared-param-swapper/blob/HEAD/README.ru.md)

# RVT Shared Parameter Swapper (`RvtParamSwapper.exe`)

Standalone, zero-install Windows desktop tool for batch-replacing **Shared Parameters** (GUID, Name, and `DESCRIPTION` tooltips) directly inside closed Autodesk Revit files (`.rvt`, `.rte`, `.rfa`) across **Autodesk Revit 2020–2027** (plus built-in offline calibration for **Revit 2028+**) — **without launching Revit**, without Revit plugins, without Python, and without `.NET 8` runtime dependencies.

> **Supported versions:** Autodesk Revit 2020–2027 (all 8 versions built-in, full Shared Parameter data type coverage) + built-in offline calibration for Revit 2028+. Revit 2019 and earlier are not supported.

> **Safety First:** Original files are **never** modified in place. Every operation writes patched copies to a separate output folder, followed by post-write structural verification.

---
