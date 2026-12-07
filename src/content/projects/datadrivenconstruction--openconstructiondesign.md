---
repo: "datadrivenconstruction/OpenConstructionDesign"
name: "OpenConstructionDesign"
description: "Open-source CAD-BIM editor where you and your AI build the same model with the same 144 tools: desktop, browser, CLI, MCP, IFC in/out, ERP link."
readmeQualityOk: true
url: "https://github.com/datadrivenconstruction/OpenConstructionDesign"
homepage: "https://openconstructiondesign.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["architecture", "bim", "cad", "construction", "engineering", "ifc", "open-source", "rust", "aec", "ai-agents"]
stars: 142
forks: 27
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-19T16:02:45Z"
lastCommitAt: "2026-12-07T08:10:02Z"
lastReleaseAt: "2026-11-29T14:39:35Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 34
maintainers: ["datadrivenconstruction"]
openGraphImageUrl: "https://opengraph.githubassets.com/6d1f700db82b06eeb291aaac3306583ad8b2245c9a954a26434abe43d5bff694/datadrivenconstruction/OpenConstructionDesign"
discussionCount: 1
---

Desktop, browser and command line · IFC in and out · the desktop editor works offline, no account needed.</p>

OpenConstructionDesign is a CAD-BIM editor written in Rust, with its own geometry kernel and file
readers. A project is one SQLite file with the model and its full change history. Ask the
built-in assistant, connect an agent over MCP or script it from the command line: every change
arrives as a preview, and nothing touches your model until you press **Apply**.

> **Note**
>
> Latest release: **v1.7.2** ([release notes](https://github.com/datadrivenconstruction/OpenConstructionDesign/releases/tag/v1.7.2),
> [changelog](https://github.com/datadrivenconstruction/OpenConstructionDesign/blob/HEAD/CHANGELOG.md)). The project format, APIs and interface can still change between
> releases. Keep the originals of the files you open and an IFC export for long-term storage.

## Quick start

### Desktop

Download from the [v1.7.2 release](https://github.com/datadrivenconstruction/OpenConstructionDesign/releases/tag/v1.7.2),
unpack and start `ddc-app`. Each package also holds the `ddc` command-line tool.
