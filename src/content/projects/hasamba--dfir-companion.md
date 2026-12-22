---
repo: "hasamba/DFIR-Companion"
name: "DFIR-Companion"
description: "DFIR forensics companion server + capture extension"
readmeQualityOk: true
url: "https://github.com/hasamba/DFIR-Companion"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
stars: 45
forks: 4
openIssues: 14
closedIssues: 2273
watchers: 0
contributors: 4
recentReleases: 1
createdAt: "2026-07-07T15:51:33Z"
lastCommitAt: "2026-12-22T12:41:31Z"
lastReleaseAt: "2026-09-26T12:47:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 40
maintainers: ["hasamba", "slavaolesik", "kim-ip2location"]
openGraphImageUrl: "https://opengraph.githubassets.com/77ea5416a985dcfe0df10fe579f4135b459e074dffb0013d4ec50c70462b055a/hasamba/DFIR-Companion"
---

# DFIR Companion

> **AI-assisted DFIR triage - on your machine.** Turns investigation screenshots and imported
> artifacts into a forensic timeline, findings, IOCs, an asset↔IoC graph, and shareable reports;
> ask Watson, the per-case AI chat, questions in plain English and collaborate with other investigators.

A localhost digital-forensics / incident-response companion. A browser extension
captures screenshots of your investigation (Velociraptor, EDR/SIEM dashboards, Security Onion, Splunk4DFIR, VolWeb, VirusTotal, etc.) as
evidence; a local server stores them, runs **windowed AI vision analysis** into an
accumulating per-case investigation state, and serves a **live dashboard** plus
exportable reports.

Everything runs on your machine - the companion binds to `127.0.0.1` only, evidence
stays on disk, and the AI provider is yours to choose.
