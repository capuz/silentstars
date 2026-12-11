---
repo: "referefref/honeydet"
name: "honeydet"
description: "Signature based honeypot detector tool written in Golang"
readmeQualityOk: true
url: "https://github.com/referefref/honeydet"
homepage: "https://jamesbrine.com.au"
language: "Go"
languages: ["Go"]
languagePcts: [61]
topics: ["cyber-threat-intelligence", "deception-technology", "honeypot", "offen", "red-team", "honeypots"]
stars: 116
forks: 8
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 2
createdAt: "2023-12-26T08:51:58Z"
lastCommitAt: "2026-12-11T20:01:16Z"
lastReleaseAt: "2026-10-16T10:42:46Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 99
undervaluedScore: 51
maintainers: ["referefref"]
openGraphImageUrl: "https://opengraph.githubassets.com/cfd4ccf5ee3a1c5d8a722ae70de338e1142b711eee12aae636aed7caf20a88b4/referefref/honeydet"
fundingLinks: ["GITHUB:https://github.com/referefref", "CUSTOM:paypal.me/referref"]
---

# honeydet Go Honeypot Detector

### What does honeydet do?

honeydet is a signature based, multi-step, high interaction, multi-threaded honeypot detection tool written in Golang.
It can detect honeypots based upon the premise that, given a set of specifically crafted requests they will generate a unique and identifying response.
It can be run either as a web server, a command line tool, or as a web API.
Signatures support multi-step, hex, string and regex detection on TCP and UDP.
Features a SQL backend for persistent scans which can be managed through the web interface.
Shodan API integration for non-private IPs, automatically adds shodan host information when the flag is set (currently CLI only)
