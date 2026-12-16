---
repo: "wardy-uk1/PSA-Scan"
name: "PSA-Scan"
description: "Open-source, FORScan-style Windows diagnostic tool for Citroën/Peugeot cars: full-module fault scans, live data, coding and service functions over ELM327 and J2534 adapters"
readmeQualityOk: true
url: "https://github.com/wardy-uk1/PSA-Scan"
language: "C#"
languages: ["C#"]
languagePcts: [84]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 3
createdAt: "2026-12-06T18:31:19Z"
lastCommitAt: "2026-12-16T16:42:55Z"
lastReleaseAt: "2026-12-13T06:39:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 54
maintainers: ["noreply", "claude", "wardy-uk1"]
openGraphImageUrl: "https://opengraph.githubassets.com/164bdc5c7f643760b1ecd09f4a296fed50a9097a2e1dade2b98857843b66cf93/wardy-uk1/PSA-Scan"
---

# PSA Scan

PSA Scan is a free, open-source diagnostic tool for Windows, Linux and macOS, in the spirit of FORScan but for Citroën/Peugeot (PSA) cars. It talks to your car through a cheap OBD adapter and shows you, in plain English, what is wrong. It is licensed under GPL-3.0. "PSA Scan" is a working name and may change.

## Current status

This is Plan 1 of the project. It can currently:

- Scan the car's modules for fault codes, and clear them.
- Read the VIN.
- Save a fault report.
- Record a traffic log of everything sent to and from the adapter.
- Show live data (see below), and record and replay it.
- Run in a simulator mode, so you can try the app without a car.
- Show the car's workshop documents on the **Docs** page (see below), and open the repair information for a fault code with one click.

The first car is the Citroën C4 Picasso II (B78) 1.6 HDi. **The module data for this car is UNVERIFIED until it has been tested on a real car.** Treat what you see as a best guess. Anything unknown is shown as "Unknown" with the raw hex value rather than a made-up label.

Coding, adaptations and other write features do not exist yet.
