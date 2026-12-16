---
repo: "h0tak88r/AutoAR"
name: "AutoAR"
description: "AutoAR is an automated security reconnaissance tool, ASM and Discord bot for bug bounty hunters and penetration testers. It automates gathering subdomains, scanning ports, detecting technologies, mapping GitHub repositories, fuzzing, testing vulnerabilities, and AI analysis."
readmeQualityOk: true
url: "https://github.com/h0tak88r/AutoAR"
language: "Go"
languages: ["Go", "JavaScript"]
languagePcts: [65, 25]
topics: ["automation", "bash", "cybersecurity", "scanning", "attack-surface-managment", "asm", "bughunting", "pentesting"]
stars: 394
forks: 80
openIssues: 0
closedIssues: 3
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2024-06-24T18:40:23Z"
lastCommitAt: "2026-12-16T01:00:49Z"
lastReleaseAt: "2026-04-17T05:10:59Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 38
maintainers: ["h0tak88r"]
openGraphImageUrl: "https://opengraph.githubassets.com/3db36ce2893c9533c159fac05ba6482e09ed0bbde86e021de51a3758a53d4e98/h0tak88r/AutoAR"
---

# AutoAR — Automated Attack & Reconnaissance Platform

**Reconnaissance, vulnerability scanning, findings, and reporting for authorized security testing.**

AutoAR is a Go platform for bug bounty hunters and penetration testers. It connects reconnaissance, vulnerability scanning, asset inventory, AI-assisted triage, report drafting, and result storage in one CLI and web dashboard.

The pipeline covers subdomain enumeration, live-host detection, DNS takeover checks, nuclei scanning, JavaScript analysis, GitHub exposure, mobile application analysis, and continuous monitoring. Non-empty result files can be uploaded directly to Cloudflare R2.

The dashboard uses native Go JWT authentication with PostgreSQL or SQLite. Supabase is not required. See [Dashboard authentication](https://github.com/h0tak88r/AutoAR/blob/HEAD/docs/DASHBOARD_AUTH.md).
