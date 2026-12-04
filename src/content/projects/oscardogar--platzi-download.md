---
repo: "OscarDogar/Platzi-Download"
name: "Platzi-Download"
description: "Permite descargar videos de platzi muchos más rápido. Permite descargar tanto los videos, las lecturas, los subtítulos (si están disponibles) y los recursos de cada una de las clases."
readmeQualityOk: true
url: "https://github.com/OscarDogar/Platzi-Download"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["descargar", "download", "downloader", "platzi", "cursos", "descargar-videos-platzi", "platzi-download", "platzi-downloader"]
stars: 105
forks: 13
openIssues: 0
closedIssues: 58
watchers: 7
contributors: 3
recentReleases: 0
createdAt: "2023-04-23T17:02:08Z"
lastCommitAt: "2026-12-04T04:37:37Z"
lastReleaseAt: "2024-01-08T05:28:52Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 96
undervaluedScore: 41
maintainers: ["OscarDogar", "svaldivia12", "an1nf"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/631642402/59ebc864-def0-43ef-9eb3-5b33107517e6"
fundingLinks: ["GITHUB:https://github.com/OscarDogar"]
---

# 📌 Overview

**Platzi-Download** is a Python automation tool designed to download **complete Platzi courses** in a structured and scalable way.

It handles everything from course parsing to video downloads and optional resources extraction.

# ⚙️ What It Does

The pipeline automatically processes each course URL:

- 🔐 Validates session cookie and course access
- 🔎 Extracts lesson links and metadata
- 🌐 Fetches lesson pages asynchronously (`aiohttp`)
- 🧠 Parses video URLs and lecture metadata
- 📎 Downloads course resources (optional)
- 🎥 Downloads videos using `yt-dlp`
- 🧹 Cleans temporary files (optional)
- 📊 Generates structured course output files

## 📚 Multi-Course & Route Support

You can download:

- ✅ A single course
- ✅ Multiple courses
- ✅ A complete Platzi Route
- 💙 Special thanks to **[@a-peirogon](https://github.com/a-peirogon)** for contributing the Platzi Route implementation.
- 💙 Special thanks to **[@svaldivia12](https://github.com/svaldivia12)** for adding multi-line COURSE_URL support and duplicate URL removal.
