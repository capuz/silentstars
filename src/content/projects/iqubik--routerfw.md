---
repo: "iqubik/routerFW"
name: "routerFW"
description: "openwrt smart builder with docker"
originalDescription: "openwrt smart builder with docker"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/iqubik/routerFW"
language: "Shell"
languages: ["Shell", "Batchfile"]
languagePcts: [43, 37]
stars: 47
forks: 6
openIssues: 0
closedIssues: 8
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-12-12T22:13:32Z"
lastCommitAt: "2026-12-15T16:59:58Z"
lastReleaseAt: "2026-01-05T18:42:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 47
maintainers: ["iqubik", "m-sfln"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc9cb59e33ce7f21496599a37f20e7e828c9ccc9fa0d80cd63f486968b02f511/iqubik/routerFW"
discussionCount: 1
---

# Language / Language

[🇷🇺 Russian] | [🇺🇸 English](https://github.com/iqubik/routerFW/blob/HEAD/README.en.md) | [فارسی](https://github.com/iqubik/routerFW/blob/HEAD/README.fa.md) | [简体中文](https://github.com/iqubik/routerFW/blob/HEAD/README.zh.md)

# 🚀 OpenWrtFW Builder v4.80+ (Image + Source) + ipk/apk injection

Many people have surely wanted a personal router binary for OpenWrt with a full configuration and custom packages. Not just a backup, but a direct rollback of the version into a clean `.bin`!

The project has now grown into a **universal all-in-one tool** combining two approaches: fast building (**ImageBuilder**) and full compilation (**SourceBuilder**).

---

## 📥 Installation and Download

The entire project is **a single self-extracting file** `_unpacker`. You don't need to download zip archives or clone the repository.

*   **Prerequisites:** Install a working container runtime: `Docker` or `Podman`. By default, the builder uses `ROUTERFW_RUNTIME=auto`.
