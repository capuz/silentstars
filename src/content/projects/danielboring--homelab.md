---
repo: "DanielBoring/HomeLab"
name: "HomeLab"
description: "This is my entire homelab documentation files. Here you'll find notes, setups, and configurations for infrastructure, applications, networking, and more."
readmeQualityOk: true
url: "https://github.com/DanielBoring/HomeLab"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [63, 21]
stars: 6
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-08-17T00:15:08Z"
lastCommitAt: "2026-12-01T23:59:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 79
maintainers: ["DanielBoring", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b4a6d444d3c15168009155a527b6d16b155171b98e5b6769fd7567671d04203/DanielBoring/HomeLab"
---

# HomeLab

A collection of self-hosted services and infrastructure configurations for my personal home lab environment. This repository contains Docker Compose configurations, deployment scripts, and documentation for various services.

## Overview

This repository serves as the central configuration hub for my home lab infrastructure, emphasizing:
- **Infrastructure as Code**: All service configurations are version-controlled
- **Security Best Practices**: Secrets management using environment variables
- **Docker-First Approach**: Containerized services for easy deployment and management
- **Documentation**: Comprehensive setup guides for each service

## Services

### Traefik
Reverse proxy and TLS termination layer. Creates the shared `traefik` Docker network used by services that need to be exposed via domain names.
