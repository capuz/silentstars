---
repo: "oyz8/AlwaysData-baihu"
name: "AlwaysData-baihu"
description: "One-click deployment of Baihu Panel on AlwaysData free hosting"
originalDescription: "一键在 AlwaysData 免费主机 部署白虎面板"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/oyz8/AlwaysData-baihu"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
stars: 14
forks: 7
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-04-06T07:11:25Z"
lastCommitAt: "2026-12-05T19:37:43Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 59
undervaluedScore: 25
maintainers: ["oyz8"]
openGraphImageUrl: "https://opengraph.githubassets.com/bb8dede6c45ba83760a0bf69fa41ce32e99b3b92b8f0fc164dfe2b988fe3efe3/oyz8/AlwaysData-baihu"
---

# Baihu Panel AlwaysData One-Click Install Script

> ⭐ **If this helps you, please give it a Star to show your support!**
> 👉 Sign-up address: [https://admin.alwaysdata.com/](https://admin.alwaysdata.com/)

One-click deployment of Baihu Panel on **AlwaysData free hosting**: a single command over SSH handles the download, configuration, site switching, and GitHub backup (Deploy Key), so you don't need to go through the admin panel and set each item manually.

---

## ✨ Features

* 🚀 Full install with one SSH command (non-interactive, driven by environment variables)
* 🔐 Automatically retrieves the default admin password
* 🌐 Automatically switches the site to User program and restarts it (completed automatically via either API Key or admin panel password)
* 📦 Built-in SQLite, ready to use out of the box
* 🔑 Backup now uses GitHub Deploy Key instead of `GH_TOKEN`, so you don't need to fill in a set of `GH_*` variables in the panel
* 🧹 Re-running upgrades in place: keeps `data/` and `configs/`, and only replaces the main program

---
