---
repo: "NeanderthalMan/studio-one-mcp"
name: "studio-one-mcp"
description: "MCP server for PreSonus Studio One: read .song files, and drive a running Studio One (mixer, transport, tracks, markers, ~1,000 commands) through an in-app bridge device."
readmeQualityOk: true
url: "https://github.com/NeanderthalMan/studio-one-mcp"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["daw", "mcp", "model-context-protocol", "presonus", "studio-one"]
stars: 18
forks: 5
openIssues: 1
closedIssues: 4
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2026-09-28T01:14:37Z"
lastCommitAt: "2026-12-29T05:36:40Z"
lastReleaseAt: "2026-11-09T02:36:58Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 95
undervaluedScore: 48
maintainers: ["NeanderthalMan"]
openGraphImageUrl: "https://opengraph.githubassets.com/93b74e71ed2f3d045ba451fffa7ed69f07496608cde4cb5a18de297d0444ef9e/NeanderthalMan/studio-one-mcp"
---

# studio-one-mcp

An [MCP](https://modelcontextprotocol.io) server for PreSonus **Studio One**. It lets Claude and other MCP clients read your songs and control a running Studio One.

Studio One has no public API, no OSC, and no network scripting. This server combines two things it *does* have:

| Layer | How | Needs Studio One running? |
|---|---|---|
| **`song_*` tools** | Parse `.song` files, which are zip archives of XML: tempo map, meter, markers, arranger sections, tracks, takes, clips, mixer, plug-in inserts and media. | No. Reflects the last save or autosave. |
| **`live_*` tools** | A small control-surface device, installed into Studio One, that answers requests through a local **file mailbox**. It uses Studio One's own JavaScript device SDK. | Yes |
