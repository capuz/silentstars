---
repo: "akshaysharma1088/dataranger"
name: "dataranger"
description: "Open-source AI agent that patrols your data, fixes only what it can prove against the source, and sends the rest to a person with the evidence. Works with Snowflake, dbt and DuckDB, runs as a GitHub Action, and speaks MCP."
readmeQualityOk: true
url: "https://github.com/akshaysharma1088/dataranger"
homepage: "https://akshaysharma1088.github.io/dataranger/"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["benchmark", "data-cleaning", "data-engineering", "data-observability", "data-pipelines", "data-quality", "data-repair", "duckdb", "llm-agents", "python"]
stars: 69
forks: 31
openIssues: 13
closedIssues: 82
watchers: 1
contributors: 33
recentReleases: 10
createdAt: "2026-10-29T04:31:40Z"
lastCommitAt: "2026-12-26T20:39:53Z"
lastReleaseAt: "2026-11-12T21:25:49Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "community_hub"]
healthScore: 97
undervaluedScore: 45
maintainers: ["akshaysharma1088", "YJuDeAd", "devsoniclk"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1437946749/08e130f6-447a-443d-a463-6227d93f5f3f"
discussionCount: 21
---

## See it in a minute

To copy: `pip install dataranger && dataranger demo`

The demo patrols a sample payments table with planted problems and writes a report you open in a browser. It runs locally in a few seconds, with no account or API key. Add `--open` to have it open the dashboard for you when it finishes.

For each incident the report shows every fix DataRanger tested on a copy and how far each one left the data from the source's control totals. Above, dividing one channel's amounts by 100 matches the source exactly, so that fix was applied; the same fix on every channel would have left a 99% gap. To run it on your own tables, see [Try it](#try-it).

If DataRanger is useful to you, a ⭐ on the repo helps other people find it.

---

## The patrol loop

A park ranger walks the trails, fixes what is safe to fix on the spot, radios in anything dangerous,
and files a report. DataRanger does the same for your tables.

Most data-quality tools stop at an alert. Letting an AI agent fix data is the obvious next step, and a risky one: a wrong fix can pass every monitor you have. So every patrol follows the same six steps.
