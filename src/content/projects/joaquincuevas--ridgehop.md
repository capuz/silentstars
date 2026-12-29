---
repo: "Joaquincuevas/ridgehop"
name: "ridgehop"
description: "Will your LoRa link reach? If not, where to hop. MCP server: real terrain + ITM, Meshtastic presets, repeater suggestions."
readmeQualityOk: true
url: "https://github.com/Joaquincuevas/ridgehop"
homepage: "https://ridgehop.org"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["longley-rice", "lora", "lorawan", "mcp", "mcp-server", "meshcore", "meshtastic", "propagation", "rf", "terrain"]
stars: 6
forks: 45
openIssues: 79
closedIssues: 131
watchers: 0
contributors: 43
recentReleases: 2
createdAt: "2026-12-04T02:09:23Z"
lastCommitAt: "2026-12-29T17:07:26Z"
lastReleaseAt: "2026-12-07T00:05:09Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 92
undervaluedScore: 74
maintainers: ["Joaquincuevas", "KangW1201", "Kartikey22196"]
openGraphImageUrl: "https://opengraph.githubassets.com/ade4d3f7e0ded5d396335964b34f772de964f3b3e64a0eb57ff3d4c2e2869b5c/Joaquincuevas/ridgehop"
discussionCount: 2
---

**English** · [Español](https://github.com/Joaquincuevas/ridgehop/blob/HEAD/README.es.md) · [Português](https://github.com/Joaquincuevas/ridgehop/blob/HEAD/README.pt-BR.md)

**Will your LoRa link reach? If not, where to hop.**

🗺️ **[Try the web map](https://ridgehop.org/playground/)**: click two points and see if the link reaches. Nothing to install.

Ask your AI agent whether a LoRa / Meshtastic link will reach, and where to put the repeater when it won't. Real terrain,
real propagation model, no guessing.

ridgehop is an [MCP](https://modelcontextprotocol.io) server. It gives Claude (or any MCP client) Copernicus GLO-30
terrain (30 m) and the Longley-Rice / ITM propagation model, with presets for every Meshtastic region and modem preset.
It runs locally: no backend, no API keys.

**What it answers**

- **Will this link work?** A verdict and the margin in dB from 30 m terrain and the ITM model, not a range guess.
- **It won't. Where do I put a repeater?** Ranked sites that close the link, or a relay chain of up to 4 repeaters.
- **Where does my mesh need its next node?** The nodes and links your mesh can't lose, and where a new node helps most.
