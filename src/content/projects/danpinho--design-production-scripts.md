---
repo: "danpinho/design-production-scripts"
name: "design-production-scripts"
description: "Automation scripts for design production workflows — InDesign, Illustrator, macOS & more."
readmeQualityOk: true
url: "https://github.com/danpinho/design-production-scripts"
language: "JavaScript"
languages: ["JavaScript", "AppleScript"]
languagePcts: [58, 25]
stars: 20
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-26T05:20:56Z"
lastCommitAt: "2026-12-13T18:18:30Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 55
undervaluedScore: 27
maintainers: ["danpinho"]
openGraphImageUrl: "https://opengraph.githubassets.com/dac31f312d3cf92f22a3b0f3a38d2a04a9f2ac591f780627317f05a1cfeff721/danpinho/design-production-scripts"
---

# design-production-scripts

Small scripts that take the repetitive work out of design production — renaming exports, setting up documents, formatting pasted content, and other things that shouldn't require manual effort.

Built for InDesign, Illustrator, and macOS.

## Usage

- **InDesign (`.jsx`)** — Copy into your InDesign `Scripts Panel` folder and run from **Window → Utilities → Scripts**.
- **Illustrator (`.jsx`)** — Run via **File → Scripts → Other Script…**, or copy into Illustrator's `Presets/<locale>/Scripts` folder.
- **macOS (`.applescript`)** — Open in Script Editor to run or export as an app/Quick Action, or run from the terminal with `osascript <script>`.
- **Python (`.py`)** — Check the settings and arguments in the tables below, then run `python3 <script> [arguments]`. Five scripts use only the standard library. The other two require packages you can install in a virtual environment.
  - For Excel workbooks, run `python3 -m pip install pandas openpyxl`.
  - For JPEG metadata, run `python3 -m pip install piexif`.
