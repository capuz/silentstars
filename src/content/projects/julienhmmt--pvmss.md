---
repo: "julienhmmt/pvmss"
name: "pvmss"
description: "PVMSS is a lightweight, self-service web portal for Proxmox Virtual Environment. It allows users to create and manage virtual machines without needing direct access to the Proxmox web UI."
readmeQualityOk: true
url: "https://github.com/julienhmmt/pvmss"
homepage: "https://j.hommet.net/pvmss"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [63, 20]
topics: ["docker", "docker-image", "kubernetes", "proxmox", "proxmox-apis", "proxmox-ve"]
stars: 99
forks: 10
openIssues: 2
closedIssues: 31
watchers: 2
contributors: 3
recentReleases: 2
createdAt: "2025-07-13T10:31:59Z"
lastCommitAt: "2026-12-26T10:30:34Z"
lastReleaseAt: "2026-12-21T18:43:43Z"
status: "thriving"
tags: ["funded"]
healthScore: 98
undervaluedScore: 53
maintainers: ["claude", "julienhmmt"]
openGraphImageUrl: "https://opengraph.githubassets.com/98c919e4f17268a99cf389d785cd3d8a9bee930123953121ad03d2644faadff8/julienhmmt/pvmss"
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
5. [VM templates and sign-in](#vm-templates-and-sign-in)
6. [Going further](#going-further)
7. [Coming from v0.3](#coming-from-v03)
8. [Limitations](#limitations)
9. [License](#license)

## What it does

PVMSS is a web application (Go REST API + SvelteKit SPA) that drives every VM action through the Proxmox API and keeps its own configuration in SQLite. The interface is available in English, French, German, and Italian.

**For users**
