---
repo: "sweetk-dev/05-IITP-DABT-Admin"
name: "05-IITP-DABT-Admin"
description: "5. Operation and management software for a platform that supports independent living for persons with disabilities"
originalDescription: "5.장애인 자립 생활 지원 플랫폼 운영관리 SW"
descriptionLang: "ko"
readmeQualityOk: true
url: "https://github.com/sweetk-dev/05-IITP-DABT-Admin"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
stars: 16
forks: 14
openIssues: 0
closedIssues: 15
watchers: 0
contributors: 14
recentReleases: 7
createdAt: "2025-06-20T03:38:21Z"
lastCommitAt: "2026-12-29T00:12:46Z"
lastReleaseAt: "2026-12-29T00:13:11Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 92
undervaluedScore: 87
maintainers: ["bugmade0916", "sweetk-dev", "doa4004"]
openGraphImageUrl: "https://opengraph.githubassets.com/466c4e43bf8443ded58b268d7e6b3f4c6836fa2c7d61adc7c52241df68fe7056/sweetk-dev/05-IITP-DABT-Admin"
---

# IITP DABT Admin

IITP DABT (Data API Business Tool) Admin system.

## 📋 Project Overview

This project is the administrator interface of the IITP DABT system. It provides features such as user management, API key management, and system monitoring.

### 🏗️ Architecture

```
05-IITP-DABT-Admin/
├── packages/
│   └── common/          # Shared BE/FE utilities
├── be/                  # Backend (Node.js + Express + Sequelize)
├── fe/                  # Frontend (React + TypeScript + Vite)
└── README.md           # This file
```

## 🚀 Quick Start

### 1. Prerequisites

- **Node.js**: 22.x or later
- **npm**: 9.x or later
- **PostgreSQL**: 12.x or later
- **Git**: Latest version

### 2. Clone the Project

```bash
git clone <repository-url>
cd 05-IITP-DABT-Admin
```

### 3. Full Project Setup (Recommended)

```bash
# Set up the entire project at once (OS is auto-detected)
npm run setup
```

> **🖥️ OS Auto-Detection**: Runs the appropriate script automatically in Windows, Linux, and macOS environments.

Or set up each part individually:
