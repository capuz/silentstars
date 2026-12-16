---
repo: "rmyndharis/OpenWA-plugins"
name: "OpenWA-plugins"
description: "Official & community plugins for OpenWA — the open-source WhatsApp API Gateway."
readmeQualityOk: true
url: "https://github.com/rmyndharis/OpenWA-plugins"
homepage: "https://www.open-wa.org"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
stars: 105
forks: 40
openIssues: 1
closedIssues: 5
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-06-22T10:31:04Z"
lastCommitAt: "2026-12-16T02:12:41Z"
lastReleaseAt: "2026-06-23T07:45:14Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 94
undervaluedScore: 36
maintainers: ["rmyndharis", "probably-ABHINAV", "yederlv"]
openGraphImageUrl: "https://opengraph.githubassets.com/226d56b54f7ef47d449e65a80f92c599e2fcd21815a1ac77b1b9334784c93c07/rmyndharis/OpenWA-plugins"
fundingLinks: ["GITHUB:https://github.com/rmyndharis"]
---

# OpenWA Plugins

**Official & community plugins for [OpenWA](https://github.com/rmyndharis/OpenWA) — the open-source WhatsApp API Gateway.**

Extend your WhatsApp gateway with drop-in capabilities: log conversations to a spreadsheet, auto-reply to customers, greet new leads, and more — installed in seconds, no fork required.

[Install a plugin](#installing-a-plugin) · [Plugin catalog](#plugin-catalog) · [Write your own](#authoring-a-plugin) · [Contributing](#contributing)

---

> **Status:** Active — a growing catalog. This repository is the home for installable OpenWA plugins and the conventions for building them. The catalog grows as plugins reach release.

## Overview

OpenWA ships with a small, security-first plugin runtime. A plugin is a self-contained folder — a `manifest.json` plus a compiled entry file — that reacts to WhatsApp activity through a typed **hook** system and acts through a narrow, permission-gated **capability** API. Plugins are uploaded as a `.zip`, loaded in a **disabled** state, and only run after an administrator explicitly enables them.

This repository provides:
