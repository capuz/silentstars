---
repo: "salitress/palantir"
name: "palantir"
description: "Nmap-driven recon scanner for HTB/CPTS/OSCP labs: port discovery, read-only per-protocol footprinting (SMB/LDAP/AD, Kerberos, web, databases...), known-exploit lookup, default-credential checks, and HTML/Markdown reports. Python 3, stdlib-only core."
readmeQualityOk: true
url: "https://github.com/salitress/palantir"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-19T09:56:03Z"
lastCommitAt: "2026-12-28T23:49:55Z"
lastReleaseAt: "2026-11-23T00:44:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 51
maintainers: ["salitress"]
openGraphImageUrl: "https://opengraph.githubassets.com/bc1f9e580921483e534375a608f4940b24fde2eb764844638e9ec29bca61662b/salitress/palantir"
---

**Automated recon for authorized labs (HTB, CPTS, OSCP).**

Give it an IP and you get ports, services, per-protocol enumeration, known exploits and web surface, with a report that tells you where to start.

- **It shows its work:** every command is printed along with why it runs.
- **It never exploits anything on its own:** the next step is written out for you, ready to copy. It's *OSCP-safe* by default; `--no-oscp-safe` brings back the classic automatic post-exploitation (credential dump after a `(Pwn3d!)`, `krbtgt` DCSync, exploiting NSE scripts and the Zerologon check).
- **A single Python file**, no dependencies. It only needs `nmap`; every other tool is used if you have it.

## Contents

[Why](#why) · [Quick start](#quick-start) · [The report](#the-report) · [What it does, step by step](#what-it-does-step-by-step) · [What it checks on each service](#what-it-checks-on-each-service) · [With a credential](#with-a-credential) · [Flags](#flags) · [Recipes](#recipes) · [Tunnels](#tunnels) · [Safe for exam use](#safe-for-exam-use) · [Requirements](#requirements) · [Tips](#tips) · [Documentation](#documentation)
