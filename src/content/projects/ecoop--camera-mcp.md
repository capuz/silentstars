---
repo: "ecoop/camera-mcp"
name: "camera-mcp"
description: "MCP server + always-on wildlife monitor for home IP cameras: a lightweight motion frontend gates MegaDetector + SpeciesNet to save compute, and visits go to a SQLite log Claude can query, with a web dashboard for review and tagging."
readmeQualityOk: true
url: "https://github.com/ecoop/camera-mcp"
language: "Python"
languages: ["Python"]
languagePcts: [82]
topics: ["claude", "computer-vision", "ip-camera", "mcp", "megadetector", "model-context-protocol", "speciesnet", "wildlife"]
stars: 5
forks: 1
openIssues: 32
closedIssues: 118
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-21T21:45:02Z"
lastCommitAt: "2026-12-26T20:44:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 95
undervaluedScore: 55
maintainers: ["ecoop"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9ffa435bcb3d52945545e2d4eef32fc80429726c87c2a47c9f8b08631cbe9e6/ecoop/camera-mcp"
---

# camera-mcp

_Last updated: 2026-12-26_

An MCP server and an always-on monitor for home IP cameras, built to watch for wildlife on one
machine without saturating it.

- **Motion first, models second.** A lightweight motion frontend watches every camera on small
  grayscale frames and opens a window only when something moves; only those windows reach the
  detector. Analysis regions, motion masks and exclusion zones cut the work further, so six cameras
  fit on one Apple-Silicon GPU.
- **Detect, then identify.** MegaDetector finds animals, people and vehicles; SpeciesNet names the
  animal, limited to species found in your area. Each arrival-to-departure is logged as one visit in
  SQLite, with a thumbnail, a full-resolution still and a clip.
- **Junk control.** A memory of fixed scenery, "ignore" zones that drop boxes before they are
  classified, and a reversible gate for unidentified visits keep leaves, fruit and feeder roofs out
  of the log.
- **Ask Claude.** The MCP tools below answer live and history questions (what came by overnight, is
  the yard clear) and say plainly when a camera wasn't being watched.
