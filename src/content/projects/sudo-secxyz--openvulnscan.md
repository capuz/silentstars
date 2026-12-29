---
repo: "sudo-secxyz/OpenVulnScan"
name: "OpenVulnScan"
description: "A simple vulnerability scanning application built with FastAPI. vulnerability-scanner open-source-security nmap-cve SIEM"
readmeQualityOk: true
url: "https://github.com/sudo-secxyz/OpenVulnScan"
homepage: "https://sudo-sec.xyz/blog/tag/openvulnscan"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [77, 22]
topics: ["opensource", "vulnerability-scanners", "pyhton"]
stars: 36
forks: 4
openIssues: 6
closedIssues: 19
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-04-19T23:38:16Z"
lastCommitAt: "2026-12-29T18:01:01Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 73
undervaluedScore: 37
maintainers: ["sudo-phantom", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/4cbcee1cb26fb6d43d78e326534df3d5c9fbae4fd3ea26a0adcc6f877bb80960/sudo-secxyz/OpenVulnScan"
discussionCount: 3
---

# OpenVulnScan

A simple vulnerability scanning application built with FastAPI.

## Setup

1. Create your environment file:
   ```bash
   cp .env.example .env
   openssl rand -hex 32   # run once for SECRET_KEY, again for AGENT_TOKEN
   ```

   | Variable | Required | Purpose |
   |----------|----------|---------|
   | `SECRET_KEY` | Yes | Signs login cookies. At least 32 characters. |
   | `ADMIN_PASSWORD` | No | Password for the admin account when it is first created. If blank, a random one is printed once in the web log. |
   | `AGENT_TOKEN` | For agents | Shared token that agents must send. If blank, agent reports are rejected. |
   | `ALLOW_REGISTRATION` | No | Set to `true` to allow self-registration. Off by default. |

2. Start the stack with Docker.

   Windows or macOS:
   ```bash
   docker compose -f docker-compose.winmac.yml up --build
   ```

   Linux:
   ```bash
   docker compose -f docker-compose.linux.yml up --build
   ```

   To run without Docker you also need Nmap, Redis, ZAP and a Celery worker. Load `.env` into your shell first:
