---
repo: "dewet22/givenergy-hass"
name: "givenergy-hass"
description: "GivEnergy Home Assistant integration"
readmeQualityOk: true
url: "https://github.com/dewet22/givenergy-hass"
language: "Python"
languages: ["Python"]
languagePcts: [87]
topics: ["givenergy", "hacs", "hacs-integration", "home-assistant", "integration", "inverter", "local-control", "modbus", "solar"]
stars: 14
forks: 0
openIssues: 35
closedIssues: 52
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2023-04-04T15:59:04Z"
lastCommitAt: "2026-12-22T10:37:26Z"
lastReleaseAt: "2026-05-15T08:25:46Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 82
undervaluedScore: 37
maintainers: ["dewet22", "dependabot[bot]", "dewet22-claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/1d41b161a71a078ea8e10b52c41ebd570756ad91521a50e25189ff7608b63a0c/dewet22/givenergy-hass"
---

# GivEnergy Home Assistant Integration

Talk to your GivEnergy inverter straight over local Modbus TCP — **no cloud, no GivEnergy portal account, no MQTT broker.** Full sensor and control coverage, a live self-building dashboard, and proper Home Assistant plumbing for automations, the Energy dashboard, voice and LLMs.

## ✨ Highlights

- 🔒 **Fully local & private** — talks to the inverter directly on your LAN; nothing leaves the house, and no GivEnergy account is involved.
- 🔋 **Every sensor and control** — PV, battery, grid and load telemetry; per-cell battery health; charge/discharge scheduling, SOC targets, and battery modes.
- 📊 **A dashboard that builds itself** — a bundled strategy renders a full six-tab layout (plus Flow, Glance and Analyst views) and resolves every entity live, so it never rots when a device moves or an entity gets renamed.
- 🤖 **Predbat- & EMS-ready** — drives Predbat on single- and multi-inverter EMS plants, with no GivTCP or MQTT broker in the loop.
- 🗣️ **Voice & LLM in one click** — a single service exposes the right entities to Assist and LLM tools (Claude / OpenAI via MCP).
