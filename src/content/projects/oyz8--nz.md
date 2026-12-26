---
repo: "oyz8/nz"
name: "nz"
description: "Deploy Nezha Panel V1 on Hugging Face (with automatic backup feature)"
originalDescription: "在 Hugging Face 部署哪吒面板 V1 版（带自动备份功能）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/oyz8/nz"
homepage: "https://nezha.loc.cc"
language: "Shell"
languages: ["Shell", "HTML"]
languagePcts: [54, 21]
stars: 60
forks: 62
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2025-12-27T16:08:50Z"
lastCommitAt: "2026-12-26T12:02:11Z"
lastReleaseAt: "2026-12-13T12:43:50Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 86
undervaluedScore: 42
maintainers: ["oyz8"]
openGraphImageUrl: "https://opengraph.githubassets.com/1d80752bd6ecbaf195d072f4017ddc4d3ae0782a4c49c31193728d9603d2d8a7/oyz8/nz"
---

# ⭐ Star it! Give the stars a shot and click your lucky hand for good fortune ⭐

## Deploy Nezha Panel V1 on Hugging Face (with automatic backup feature)

> **Important:** This setup does not use `OAuth 2.0` login (the authorization flow is cumbersome), so **you must change the default password in the panel immediately after installation** to keep it secure.

---

## 📋 Required environment variable configuration example

| Variable name | Example value | Required | Description |
| --- | --- | --- | --- |
| `ARGO_AUTH` | `eyJhIjoi.......` | ✅ | Argo Tunnel auth token, obtained from [Cloudflare Tunnels](https://one.dash.cloudflare.com/) |
| `ARGO_DOMAIN` | `nezha.com` | ✅ | Panel access domain, also used for agent reporting |
| `GITHUB_TOKEN` | `ghp_xxxxxxxx` | ✅ | GitHub token, used to automatically back up configuration files to GitHub |
| `GITHUB_REPO_OWNER` | `your_username` | ✅ | Owner of the backup repository |
| `GITHUB_REPO_NAME` | `nezha-backup` | ✅ | Name of the repository that stores configuration backups `Note: configure a private repository` |
