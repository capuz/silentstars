---
repo: "xxooioo/MiFiBar"
name: "MiFiBar"
description: "A native macOS menu bar management tool built specifically for ZTE's line of portable Wi-Fi devices"
originalDescription: "专为中兴系列随身 Wi-Fi 开发的 macOS 原生菜单栏管理小工具"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xxooioo/MiFiBar"
language: "Rust"
languages: ["Rust", "Swift"]
languagePcts: [46, 46]
stars: 36
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-28T15:05:31Z"
lastCommitAt: "2026-12-29T23:03:03Z"
lastReleaseAt: "2026-12-05T12:55:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 33
maintainers: ["xxooioo"]
openGraphImageUrl: "https://opengraph.githubassets.com/7cc09c0f2cfc3df3ee8af5d8f15ef3c1cab2f178e487dd82cc0c35b6ccaf6ce8/xxooioo/MiFiBar"
---

# MiFiBar

A native macOS and Windows status bar / system tray management utility built for ZTE's mainstream 5G portable Wi-Fi devices.

Checking signal, viewing data usage, or receiving verification codes normally requires opening a browser and logging into the admin page, which is tedious. The official web admin page also allows only a single login session, so an ordinary polling script that logs in will knock the web page offline. MiFiBar stays resident in the top menu bar on macOS or the lower-right system tray on Windows, and the installer is about 4 to 5 MB. On most mainstream models, routine viewing only uses login-free, read-only interfaces and does not kick off the web admin session; logging in temporarily happens only on demand, when you actively delete SMS messages, switch SIM cards, rename the device, or block a device.
