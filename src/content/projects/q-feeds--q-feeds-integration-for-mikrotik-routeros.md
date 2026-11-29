---
repo: "Q-Feeds/Q-Feeds-Integration-for-Mikrotik-RouterOS"
name: "Q-Feeds-Integration-for-Mikrotik-RouterOS"
description: "Q-Feeds integration for RouterOS"
readmeQualityOk: true
url: "https://github.com/Q-Feeds/Q-Feeds-Integration-for-Mikrotik-RouterOS"
language: "RouterOS Script"
languages: ["RouterOS Script"]
languagePcts: [100]
stars: 26
forks: 2
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-02-10T18:30:11Z"
lastCommitAt: "2026-11-29T12:19:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 33
maintainers: ["Q-Feeds-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/a4a607817285021698f0ef9b8e60400a648d0a8735126a3b39f8caf1edc3ce38/Q-Feeds/Q-Feeds-Integration-for-Mikrotik-RouterOS"
---

# 🛡️ Q-Feeds Blocklist Update Scripts

**Automated malware IP blocklist updates for MikroTik RouterOS**

---

## 📋 Table of Contents

- [Quick Start](#-quick-start-installation)
- [Overview](#-overview)
- [How It Works](#-how-it-works)
- [Prerequisites](#-prerequisites)
- [Detailed Installation](#-detailed-installation-guide)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [License](#-license)

---

## 🚀 Quick Start Installation

### Step 1: Acquire (free) API token from Q-Feeds
In order to use the blocklist you need to obtain an API-key which can be freely acquired on https://tip.qfeeds.com/ 

### Step 2: Copy the Scripts
1. Open `Malware Import FULL.rsc` in this repository
2. Copy the entire script content
3. Open `Malware Import DIFF.rsc` in this repository  
4. Copy the entire script content

### Step 3: Configure API Token and Settings
Before deploying, configure both scripts:

**API Token:**
- Replace `XXXXXXXXXXXXXXX` with your Q-Feeds API token in both scripts
- The FULL script automatically uses pagination (4,000 IPs per page) and stops when all data is fetched
