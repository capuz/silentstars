---
repo: "Syrup2718/winproladder-mcp"
name: "winproladder-mcp"
description: "MCP tools for generating, parsing, and validating FATEK WinProLadder .ldr and .pdw files."
originalDescription: "MCP tools for generating, parsing, and validating FATEK WinProLadder .ldr and .pdw files."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Syrup2718/winproladder-mcp"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["winproladder", "ldr-generator", "fatek", "industrial-automation", "ladder-logic", "mcp", "mcp-server", "plc", "python", "ldr"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-09-10T05:44:04Z"
lastCommitAt: "2026-12-28T07:56:13Z"
lastReleaseAt: "2026-12-24T08:10:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 55
maintainers: ["Syrup2718", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/11946c5fea8470f60624c10c6cda15b69efed0bc3b8af2feb20715818718a46e/Syrup2718/winproladder-mcp"
---

Connect AI Agents via MCP, describe your requirements in natural language, and generate `.ldr` ladder diagrams, `.pdw` projects, `.spf` monitor pages, or `.tab` register tables.

> **Important**
>
> This project is an unofficial offline tool and does not connect to or download programs to the PLC.

## Demo Video

## Features

- Generate start/stop, self-holding, timer, counter, and sequence control, with support for multiple native FUNCs.
- Generate `.pdw` for supported FBs models, with support for direct generation, template recompilation, partitioning, and comments.
- Read, analyze, compare, and modify `.ldr`; generate component comments as requested.
- Read native FBs-20MC `.ldr` exports containing CP950 network comments, and verify PDW partition network boundaries against matching export files.
- Generate standalone `.spf` monitor pages, with support for page names, devices, coordinates, and display formats. See [SPF scope](https://github.com/Syrup2718/winproladder-mcp/blob/HEAD/docs/spf-format.md).
- Generate single- or multi-table `.tab` files, with support for dynamic/fixed allocation, 16/32-bit values, and Chinese comments.
