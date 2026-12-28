---
repo: "saitomikuya/office365-manager"
name: "office365-manager"
description: "A multi-tenant Microsoft 365 management and bulk operations platform built on FastAPI + React + TypeScript (supports the international edition and 21Vianet, with multi-architecture Docker images)"
originalDescription: "基于 FastAPI + React + TypeScript 的 Microsoft 365 多租户管理与批量运维平台（支持国际版与世纪互联、多架构 Docker 镜像）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/saitomikuya/office365-manager"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [65, 26]
stars: 32
forks: 16
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2025-11-15T11:21:38Z"
lastCommitAt: "2026-12-28T13:51:15Z"
lastReleaseAt: "2026-12-28T13:51:19Z"
status: "thriving"
tags: []
healthScore: 70
undervaluedScore: 37
maintainers: ["saitomikuya"]
openGraphImageUrl: "https://opengraph.githubassets.com/402143a000d4da58a3d80ff203b4d2c9f7472ae76b6685ff79da96b0d7c46982/saitomikuya/office365-manager"
---

# Office365 Manager

A modern multi-tenant management and bulk operations platform for Microsoft 365 / Office 365 (`v2.6.1`), built with **FastAPI + React 18 + TypeScript + Tailwind CSS**. The frontend and backend are packaged into a single-container multi-architecture image (`linux/amd64` / `linux/arm64`).

> Compatible with the original `office365-manager` `config.json` and one-click import of 4-column CSV credentials. It automatically ignores legacy password hashes and stores tenant secrets encrypted with Fernet.

## 2.6.1 Updates

- **Full organization migration backup export**: The Organization Management Import / Export feature can export **CSV** and **JSON** backups that include the full `client_secret` (headers are 100% aligned with the import format, so they can be imported in one click to restore or migrate; the whole process is written to the audit log). Regular list APIs still never return secrets.
