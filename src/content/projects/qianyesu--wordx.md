---
repo: "QianyeSu/WordX"
name: "WordX"
description: "Pure-Rust surgical OOXML (.docx) CLI & sandboxed MCP server for AI agents and academic manuscripts (Zotero/EndNote/Mendeley/NoteExpress, OMML math, Track Changes, DrawingML figures)"
readmeQualityOk: true
url: "https://github.com/QianyeSu/WordX"
homepage: "https://wordx.readthedocs.io/"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["academic-writing", "ai-agents", "claude-code", "cli", "docx", "mcp", "mcp-server", "ooxml", "rust", "zotero"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 279
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-30T11:44:01Z"
lastCommitAt: "2027-01-02T10:42:10Z"
lastReleaseAt: "2026-12-27T04:42:54Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 71
maintainers: ["google-labs-stitch[bot]", "QianyeSu", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac1886aefdeedf3e355e9d4cc897d6fab22ac3b4b124ea7563699340e00cea18/QianyeSu/WordX"
---

---

---

## Why WordX

### Benchmark: Legacy OpenXML Skill vs WordX CLI

Controlled 4-task bilingual `.docx` benchmark (`d87f81f`, `gemini-4-hydrogen-high`, identical fixtures and 61 deterministic + macOS Word assertions):

| Metric | Legacy Python / OpenXML Skill | `WordX` CLI (`0.1.0`) | Delta |
| :--- | ---: | ---: | ---: |
| **Output tokens** | `71,975` | **`33,086`** | **`−54.0%` (`2.18×` fewer)** |
| **Fresh (uncached) input tokens** | `306,117` | **`272,686`** | **`−10.9%`** |
| **Total wall-clock time** | `441.0 s` | **`408.0 s`** | **`−7.5%`** |
| **Checks & macOS Word open** | `61 / 61` · `5 / 5` clean | **`61 / 61` · `5 / 5` clean** | `100%` (`0` dialogs) |

---

## Architecture & Citation Flow

---
