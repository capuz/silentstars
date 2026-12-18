---
repo: "abdel-darwish-27/bambu-cloud-mcp"
name: "bambu-cloud-mcp"
description: "MCP server for Bambu Lab printers that keeps them in cloud mode: MakerWorld search/download, slicing, overhang check, plate previews, camera, printing via Bambu's own plugin. No Developer Mode, no extracted keys."
readmeQualityOk: true
url: "https://github.com/abdel-darwish-27/bambu-cloud-mcp"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [47, 26]
topics: ["3d-printing", "bambu-lab", "bambu-studio", "makerworld", "mcp", "model-context-protocol", "3d-printer", "ai-agent", "claude", "llm-tools"]
stars: 47
forks: 5
openIssues: 6
closedIssues: 11
watchers: 0
contributors: 5
recentReleases: 1
createdAt: "2026-12-12T23:50:00Z"
lastCommitAt: "2026-12-18T05:42:15Z"
lastReleaseAt: "2026-12-17T08:23:10Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 93
undervaluedScore: 36
maintainers: ["abdel-darwish-27", "elliot-borst", "sebachu"]
openGraphImageUrl: "https://opengraph.githubassets.com/9213d7610e5a64397adb2dbe8166912f4aec9833b90fda190169f7d28e20f680/abdel-darwish-27/bambu-cloud-mcp"
---

# Bambu Cloud MCP

Find a model on MakerWorld, check how it will print, slice it with your Bambu Studio presets, and send it from your assistant. **Your printer stays in cloud mode, so Bambu Handy keeps working.** It reads every AMS tray and prints in one colour or several.

[Quick start](#quick-start) · [See the workflow](#from-model-to-print) · [AMS and multi-colour](#ams-and-multi-colour) · [Compatibility](https://github.com/abdel-darwish-27/bambu-cloud-mcp/blob/HEAD/docs/compatibility.md) · [Star history](#star-history)

*Your assistant can look at the bed itself: it homes the printer, lowers the bed out of the toolhead's way and looks again. Real frames, cloud mode, no Bambu Studio. [How it works](#live-bed-inspection)*

## Quick start

On **Linux**, install Bambu Studio from Flathub and sign in ([tested versions](#compatibility)). You’ll also need Node.js 18+, `make`, `g++`, `curl`, `unzip`, `ffmpeg`, and Python 3 with Pillow.

```bash
git clone https://github.com/abdel-darwish-27/bambu-cloud-mcp.git
cd bambu-cloud-mcp
npm ci && npm run build && npm run build:agent
```

Add the server to your MCP client, replacing the path with your checkout:
