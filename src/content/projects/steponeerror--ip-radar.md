---
repo: "steponeerror/ip-radar"
name: "ip-radar"
description: "One verdict per IP, in plain words — evidence, confidence, geo & ASN fused from 70 public intel sources. 63/70 need no API key. One command, fully self-hosted."
readmeQualityOk: true
url: "https://github.com/steponeerror/ip-radar"
homepage: "https://ipradar.huxiao0207.dpdns.org"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [60, 29]
topics: ["blocklist", "cybersecurity", "fastapi", "geoip", "ip-lookup", "lmdb", "osint", "react", "self-hosted", "threat-intelligence"]
stars: 47
forks: 2
openIssues: 22
closedIssues: 329
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-06-11T13:26:14Z"
lastCommitAt: "2026-11-30T19:27:26Z"
lastReleaseAt: "2026-10-09T08:08:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 99
undervaluedScore: 45
maintainers: ["steponeerror"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1266280252/6ce85fbe-a1d0-4f0e-be0d-c41a16858a3d"
discussionCount: 2
---

# <img src="https://raw.githubusercontent.com/steponeerror/ip-radar/HEAD/assets/logo.svg" width="28" alt="logo" style="vertical-align: -6px"> IP Radar

**English** | [简体中文](https://github.com/steponeerror/ip-radar/blob/HEAD/README.zh-CN.md)

**Pull 72 public sources into your own box — a full IP profile, not just a threat verdict.** Every lookup comes back with a plain-words verdict — evidence, confidence, geo · city · ASN, cloud/hosting, proxy · VPN · Tor, service identity, all at once. One command, self-hosted.

> The live demo runs in read-only mode (sources & updates disabled; queries fully working). Self-host to unlock everything.
>
> **Can't reach the demo?** If it fails on only one network (e.g. your home network), your router's DNS filter may be blocking `dpdns.org`, a free shared domain — reported with eero Plus "Advanced Security". How it shows up and what to do: [#281](https://github.com/steponeerror/ip-radar/discussions/281).

## Quick Start

The whole stack — FastAPI backend + built frontend — runs in one container. Docker Compose v2.24+ required (`docker compose version` to check).
