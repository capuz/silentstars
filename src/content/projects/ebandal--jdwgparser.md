---
repo: "ebandal/jDwgParser"
name: "jDwgParser"
description: "Read DWG file format"
readmeQualityOk: true
url: "https://github.com/ebandal/jDwgParser"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 12
forks: 5
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 2
createdAt: "2023-11-11T13:57:18Z"
lastCommitAt: "2026-12-29T23:03:26Z"
lastReleaseAt: "2026-12-05T00:47:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 68
undervaluedScore: 65
maintainers: ["ebandal"]
openGraphImageUrl: "https://opengraph.githubassets.com/384d3b6e95f286018355e79ce28d7bd4fb6dbc22383e995a57881372cb724d6d/ebandal/jDwgParser"
---

# jDwgParser

**At a glance**
- **What:** A pure Java tool and library that reads AutoCAD DWG drawings (R13 to R2018), converts them to PNG, SVG or PDF, and saves them as DWG files of the same or another version. No AutoCAD needed.
- **Runs on:** Java 8 or later, on Windows, Linux and macOS. No external dependencies.
- **One command:** `java -jar jdwgparser-0.3.0.jar drawing.dwg` writes `drawing.png`. Add `--json` for machine-readable results.
- **Get it:** Download the jar and its SHA-256 checksum from the repository's Releases, or build it yourself with `mvn package`.
- **License:** Free for noncommercial use. Commercial use, including any use in a company, needs a commercial license (US$490 a year or US$1,490 once, 30-day evaluation). See [LICENSING.md](https://github.com/ebandal/jDwgParser/blob/HEAD/LICENSING.md).

## Examples

The images below are public DWG drawings converted to PNG with jDwgParser's conversion command, unretouched.

```sh
java -jar jdwgparser-0.3.0.jar drawing.dwg drawing.png --size 1600
```
