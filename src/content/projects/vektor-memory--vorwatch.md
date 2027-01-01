---
repo: "Vektor-Memory/Vorwatch"
name: "Vorwatch"
description: "Vörwatch - Built by Vektor Memory - Security monitoring for a Linux server - VPS anomaly detection"
readmeQualityOk: true
url: "https://github.com/Vektor-Memory/Vorwatch"
homepage: "https://www.vektormemory.com"
language: "Python"
languages: ["Python"]
languagePcts: [90]
topics: ["linux", "monitoring", "monitoring-tool", "sbom", "security", "security-scanner", "security-tools", "server", "vps", "vps-managment"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-07-17T03:30:40Z"
lastCommitAt: "2027-01-01T11:42:52Z"
lastReleaseAt: "2027-01-01T06:39:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 57
maintainers: ["aimirrorreport-tech", "minimaxa1"]
openGraphImageUrl: "https://opengraph.githubassets.com/0c9244ce63a33b7c11c820eca8062478a076cd5bd19bbf044d98b3a0e057e68b/Vektor-Memory/Vorwatch"
---

# Vörwatch

**A Vektor Memory solution.** [Documentation](https://vektormemory.com/docs/vorwatch)

Security monitoring for a Linux server. It looks for early signs of a break-in, weak settings, vulnerable or out-of-date software and risky code in your apps, then writes down what it found and can tell you about it.

This page describes release 0.17.0.

## Install

Install these first: Linux with bash, coreutils, `git` (to clone), `ss` (package iproute2), `ps` (procps), `curl`, cron (`crontab`) for scheduled checks (`install.sh` warns at the start when one is missing; without `ss` the baseline holds no ports), and `python3` 3.9 or newer for most checks. Optional, used if present: Docker, journald, fail2ban, `chkrootkit` or `rkhunter`, gitleaks, trivy, semgrep. More setup detail is in [docs/README.md](https://github.com/Vektor-Memory/Vorwatch/blob/HEAD/docs/README.md).

```bash
sudo git clone https://github.com/Vektor-Memory/Vorwatch.git /usr/local/src/Vorwatch
cd /usr/local/src/Vorwatch
sudo bash install.sh                            # asks a few questions, offers to start
sudo vorwatch check && sudo vorwatch report     # run once, read the result
```
