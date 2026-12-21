---
repo: "julienhmmt/pvmss"
name: "pvmss"
description: "PVMSS is a lightweight, self-service web portal for Proxmox Virtual Environment. It allows users to create and manage virtual machines without needing direct access to the Proxmox web UI."
readmeQualityOk: true
url: "https://github.com/julienhmmt/pvmss"
homepage: "https://j.hommet.net/pvmss"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [64, 20]
topics: ["docker", "docker-image", "kubernetes", "proxmox", "proxmox-apis", "proxmox-ve"]
stars: 96
forks: 10
openIssues: 1
closedIssues: 22
watchers: 2
contributors: 3
recentReleases: 1
createdAt: "2025-07-13T10:31:59Z"
lastCommitAt: "2026-12-21T14:40:44Z"
lastReleaseAt: "2026-12-13T17:48:25Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 99
undervaluedScore: 51
maintainers: ["julienhmmt", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/62b5afb689cd4b4acf39174a65893bcb49b95476001fc2c33571d15d1a2e25f2/julienhmmt/pvmss"
fundingLinks: ["KO_FI:https://ko-fi.com/julienhmmt", "LIBERAPAY:https://liberapay.com/julienhmmt"]
---

# Proxmox VM Self-Service (PVMSS)

> A lightweight, self-service portal for Proxmox VE that lets users create, operate, and troubleshoot virtual machines without exposing the Proxmox UI.

French version: [README.fr.md](https://github.com/julienhmmt/pvmss/blob/HEAD/README.fr.md)

## Table of contents

1. [What it does](#what-it-does)
2. [Quick start](#quick-start)
3. [Proxmox setup](#proxmox-setup)
4. [First sign-in](#first-sign-in)
5. [VM templates carry the sign-in](#vm-templates-carry-the-sign-in)
6. [Going further](#going-further)
7. [Coming from v0.3](#coming-from-v03)
8. [Limitations](#limitations)
9. [License](#license)

## What it does

PVMSS is a web application (Go REST API + SvelteKit SPA) that drives every VM action through the Proxmox API and keeps its own configuration in SQLite. The interface is available in English, French, German, and Italian.

**For users**
