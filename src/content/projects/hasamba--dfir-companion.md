---
repo: "hasamba/DFIR-Companion"
name: "DFIR-Companion"
description: "DFIR forensics companion server + capture extension"
readmeQualityOk: true
url: "https://github.com/hasamba/DFIR-Companion"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
stars: 37
forks: 1
openIssues: 5
closedIssues: 1983
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-07-07T15:51:33Z"
lastCommitAt: "2026-12-11T19:53:37Z"
lastReleaseAt: "2026-09-26T12:47:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 43
maintainers: ["hasamba"]
openGraphImageUrl: "https://opengraph.githubassets.com/2b93e6b8209e16276ec550623221ecb623a34d79a2060d91789968234c3799e9/hasamba/DFIR-Companion"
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
