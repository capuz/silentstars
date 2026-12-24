---
repo: "Automotive-Swift/ELMterm"
name: "ELMterm"
description: "An OBD2 terminal for the next generation"
readmeQualityOk: true
url: "https://github.com/Automotive-Swift/ELMterm"
language: "Swift"
languages: ["Swift"]
languagePcts: [94]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-11-09T18:02:31Z"
lastCommitAt: "2026-12-24T12:32:42Z"
lastReleaseAt: "2026-09-17T09:52:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 64
undervaluedScore: 37
maintainers: ["mickeyl"]
openGraphImageUrl: "https://opengraph.githubassets.com/4dbcd813eb2449f429d15fa2f25c1ed90a645f78f69821397bb4fb9fbf368a3b/Automotive-Swift/ELMterm"
---

# ELMterm

A modern, intelligent terminal for automotive diagnostics that understands OBD-II, UDS, KWP, and common J1939 traffic.

## About the Name

ELM Electronics (now defunct) was the first company to create an affordable OBD-II to UART converter. Unfortunately, they released their first version on an unprotected MCU, and the market has been flooded with cheap clones ever since. The ELM327 protocol has become the de facto standard for consumer-grade automotive diagnostics, which is why this terminal bears the "ELM" name.

## Why ELMterm?

Traditional tools like `nc`, `picocom`, or `telnet` are caveman's tools when working with automotive adapters—they blindly pass bytes without understanding the protocols. **ELMterm is different.**

### The Problem with Basic Tools

When you use `nc` or `telnet` to connect to an ELM327 adapter, you see raw hex responses like:
```
7E8 10 14 49 02 01 57 41 55
7E8 21 5A 5A 5A 38 54 38 42
7E8 22 41 30 33 34 33 37 34
```

You're left to manually:
- Decode ISO-TP multi-frame messages
- Look up what service IDs mean
- Distinguish between OBD-II and UDS protocols
- Parse Negative Response Codes (NRCs)
- Figure out CAN header formats
