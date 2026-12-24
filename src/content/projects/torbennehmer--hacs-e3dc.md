---
repo: "torbennehmer/hacs-e3dc"
name: "hacs-e3dc"
description: "Homeassistant E3DC Integration"
readmeQualityOk: true
url: "https://github.com/torbennehmer/hacs-e3dc"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["battery-management-system", "e3dc", "homeassistant", "homeassistant-integration", "photovoltaic-systems"]
stars: 137
forks: 25
openIssues: 41
closedIssues: 101
watchers: 13
contributors: 11
recentReleases: 0
createdAt: "2023-05-12T16:28:36Z"
lastCommitAt: "2026-12-24T10:45:18Z"
lastReleaseAt: "2023-10-22T08:41:34Z"
status: "thriving"
tags: ["community_hub"]
healthScore: 92
undervaluedScore: 42
maintainers: ["torbennehmer", "TommiG1", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/ebddcab3d41913c4cd561c7ea0ae9f06a567ebd7cffb04fafb3f365f2d8552ef/torbennehmer/hacs-e3dc"
discussionCount: 48
---

# Homeassistant E3DC Integration - Git Version

This integration will interface with the E3DC Storage systems supprting the RCSP
protocol. It is based on [python-e3dc](https://github.com/fsantini/python-e3dc).
This repository delivers the latest features via HACS. You can use it for
testing until I can get the integration accepted to HA core (no timeline for
that, sorry).

If you encounter problems, please file an issue at the integrations issue
tracker. If possible, add a diagnostics dump always. This is important also for
enhancements if they target new data or information to be retrieved from the
unit to see what it has to offer. Always check that dump if you want to further
redact information in it. The MACs and the units serial number are redacted
already, but check for yourself! If you find information in the dump that you
consider private, please file a bug request so that I can update the anonymizing
code.
