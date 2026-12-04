---
repo: "afri-bit/candb-studio"
name: "candb-studio"
description: "CAN Bus VSCode Extension"
readmeQualityOk: true
url: "https://github.com/afri-bit/candb-studio"
language: "TypeScript"
languages: ["TypeScript", "Svelte"]
languagePcts: [57, 34]
topics: ["automotive", "can", "can-bus", "canbus", "canbus-communications", "vscode", "vscode-extension"]
stars: 8
forks: 5
openIssues: 4
closedIssues: 6
watchers: 1
contributors: 4
recentReleases: 2
createdAt: "2026-03-30T21:19:05Z"
lastCommitAt: "2026-12-04T20:25:05Z"
lastReleaseAt: "2026-12-04T20:28:51Z"
status: "thriving"
tags: ["hidden_gem", "funded", "fork_magnet"]
healthScore: 73
undervaluedScore: 48
maintainers: ["afri-bit", "cursoragent", "vanbergeijk"]
openGraphImageUrl: "https://opengraph.githubassets.com/02cc6af91a04152cff11a6a66b7ee65b0677106d3b6d7cb80037bf25323d92d4/afri-bit/candb-studio"
fundingLinks: ["GITHUB:https://github.com/afri-bit", "PATREON:https://patreon.com/afri_bit", "BUY_ME_A_COFFEE:https://buymeacoffee.com/afri.bit", "CUSTOM:https://www.paypal.com/paypalme/afribit"]
discussionCount: 0
---

# CANdb Studio

## Introduction

**CANdb Studio** is a [Visual Studio Code](https://code.visualstudio.com/) extension for working with **`.dbc`** (CAN database) files: structured editing, sidebar exploration, language features in the text editor, and optional bus monitoring and transmission when a compatible adapter is connected.

| | |
|--|--|
| **Display name** | CANdb Studio |
| **Package id** | `candb-studio` (Marketplace: `publisher.candb-studio`) |
| **Scope** | CAN and DBC (`.dbc`) workflows. Other buses or formats (e.g. LIN/LDF, FlexRay, ARXML) are not supported. |

> **Important**
>
> *Independent project; not affiliated with Vector Informatik or CANdb++.*

### What this project is

The repository builds the **`candb-studio`** extension. It includes:

- A **custom editor** (Svelte) for viewing and editing CAN databases.
- A **CAN Database** explorer in the activity bar (**CANdb Studio** container).
- **Syntax highlighting** and language integration for `.dbc` files.
- **Commands** to open databases, connect to a bus, run a monitor, and transmit frames (adapter-dependent).
