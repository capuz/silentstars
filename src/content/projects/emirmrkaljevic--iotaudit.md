---
repo: "emirmrkaljevic/iotaudit"
name: "iotaudit"
description: "One command to audit your own smart-home devices: who they phone home to, plaintext vs TLS, open ports, A-F grade and a local HTML/PDF report. CLI + MCP server, no cloud."
readmeQualityOk: true
url: "https://github.com/emirmrkaljevic/iotaudit"
homepage: "https://emirmrkaljevic.github.io/iotaudit/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["iot", "mcp", "mcp-server", "network-security", "nmap", "privacy", "python", "security", "smart-home", "cli"]
stars: 20
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-16T17:41:52Z"
lastCommitAt: "2026-12-27T07:47:36Z"
lastReleaseAt: "2026-10-25T09:38:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 48
maintainers: ["emirmrkaljevic", "wilsonccccc"]
openGraphImageUrl: "https://opengraph.githubassets.com/8594d0f6ba44be92e4466071d8d9858c69b9178933fca1d158e97ca37012c3e7/emirmrkaljevic/iotaudit"
---

# iotaudit

I wrote iotaudit for the cheap gadgets that end up on a home Wi-Fi: cameras, plugs, feeders, bulbs, doorbells, and the rest. It watches what a device does on your network and gives each one an A-F grade, a one-line safety verdict, and a one-page HTML report. Everything runs locally: no account, no telemetry, no cloud.

## Install

```bash
pipx install iotaudit
```

Capturing needs root. Install notes, optional extras (PDF and MCP), and how to get iotaudit onto macOS sudo PATH are in the [usage guide](https://github.com/emirmrkaljevic/iotaudit/blob/HEAD/docs/usage.md).

## Quick start

One command asks you to confirm this is your network, finds devices, runs the safe checks, captures passively, and writes the report:

```bash
sudo iotaudit auto
```

If you already have a capture from Wireshark or your router, analyse it without root:

```bash
iotaudit analyze capture.pcap
```

## What it does

- Grades each device with a one-line verdict and a one-page report.
- Shows who it talks to, and whether that traffic is encrypted.
- Flags surprising open ports, public DNS, and what changed since last time.
- Optional Home Assistant export, and shareable reports you can redact.
