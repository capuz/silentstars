---
repo: "OpenCHAMI/magellan"
name: "magellan"
description: "Redfish-based BMC discovery tool written in Go"
readmeQualityOk: true
url: "https://github.com/OpenCHAMI/magellan"
homepage: "https://www.openchami.org/docs/software/magellan/"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["bmc-discovery", "golang", "openchami", "bmc", "redfish", "cli", "http", "gofish", "hpc", "networking"]
stars: 21
forks: 12
openIssues: 11
closedIssues: 57
watchers: 7
contributors: 21
recentReleases: 0
createdAt: "2023-10-31T13:45:27Z"
lastCommitAt: "2026-12-08T17:59:23Z"
lastReleaseAt: "2024-08-21T17:19:59Z"
status: "thriving"
tags: ["needs_contributors", "fork_magnet"]
healthScore: 94
undervaluedScore: 68
maintainers: ["davidallendj", "bmcdonald3", "synackd"]
openGraphImageUrl: "https://opengraph.githubassets.com/f988d05fd69034e8abfce88652d4941faa378d56feb53b7650827a45bb03b17b/OpenCHAMI/magellan"
---

# OpenCHAMI Magellan

The `magellan` CLI tool is a Redfish-based, board management controller (BMC) discovery tool designed to scan networks and is written in Go. The tool collects information from BMC nodes using the provided Redfish RESTful API with [`gofish`](https://github.com/stmcginnis/gofish) and loads the queried data into an [SMD](https://github.com/OpenCHAMI/smd/) instance. The tool strives to be more flexible by implementing multiple methods of discovery to work for a wider range of systems (WIP) and is capable of being used independently of other tools or services.

> **Note**
>
> The v0.1.0 version of `magellan` is incompatible with `smd` v2.15.3 and earlier due to `smd` lacking the inventory parsing code used with `magellan`'s output.**
