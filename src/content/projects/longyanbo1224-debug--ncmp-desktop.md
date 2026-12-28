---
repo: "longyanbo1224-debug/ncmp_desktop"
name: "ncmp_desktop"
description: "What is ncmp: A desktop app that automates the daily rating task of NetEase Cloud Music's “Music Partner” program. It addresses pain points of the original GitHub Actions script format that are unfriendly to non-technical users: manually capturing cookies, invisible task progress, cookies expiring and being discovered only after the fact, and configuring 11 items through a Secrets web form. The desktop version provides: visual QR code or password login, a real-time task execution view (comparable to the Actions live log), cookie expiry reminders, parameter form configuration, and cloud execution (runs even when the computer is off)."
originalDescription: "ncmp 是什么：把网易云音乐「音乐合伙人」每日评分任务自动化的桌面程序。它解决了原 GitHub Actions 脚本形态对非技术用户不友好的痛点：Cookie 手动抓取、任务过程看不见、Cookie 过期只能事后发现、11 项配置敲 Secrets 网页表单。  桌面版提供：可视化扫码/密码登录、实时任务执行视图（对标 Actions live log）、Cookie 到期提醒、参数表单配置、云端执行（关机也跑）。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/longyanbo1224-debug/ncmp_desktop"
homepage: "https://github.com/longyanbo1224-debug/ncmp_desktop"
language: "Python"
languages: ["Python", "Kotlin"]
languagePcts: [77, 22]
stars: 7
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 9
createdAt: "2026-09-26T18:06:42Z"
lastCommitAt: "2026-12-28T07:54:22Z"
lastReleaseAt: "2026-10-30T03:51:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 53
maintainers: ["longyanbo1224-debug"]
openGraphImageUrl: "https://opengraph.githubassets.com/7a8c650db54c4e803806db50849890f27be811321fc68965b4fbeee929736b79/longyanbo1224-debug/ncmp_desktop"
---

NetEase Cloud Music “Music Partner” daily rating assistant<br>

> ⚠️ **Disclaimer**: This project is an **unofficial** third-party tool, intended solely for personal learning, research, and technical exchange. Commercial use or large-scale rating manipulation is strictly prohibited. You use it at your own risk; see [Disclaimer](#免责声明) at the end.

---

## What is this

ncmp can automatically complete NetEase Cloud Music’s “Music Partner” daily rating task for you:

- Automatically rates **20 songs** each day (5 base tasks + up to 15 extra tasks)
- Optional: leave a one-line music review comment while rating (off by default; enable it manually in settings)
- Records which songs were rated today, the score for each, and what was written, and draws your taste curve
- Works on both desktop and mobile; when your computer is off, it can hand the job to GitHub Actions for cloud execution

It aims to answer “Did it run today? Did it succeed? Which songs were rated?” You can see this as soon as you open it, without digging through logs.

> This repo is forked from upstream [ACAne0320/ncmp](https://github.com/ACAne0320/ncmp).

---
