---
repo: "FrankeyLing/steam-cdn-redir"
name: "steam-cdn-redir"
description: "Redirect Steam's download CDN"
originalDescription: "重定向Steam的下载CDN"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/FrankeyLing/steam-cdn-redir"
language: "C++"
languages: ["C++"]
languagePcts: [99]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2024-05-15T10:26:04Z"
lastCommitAt: "2026-12-29T13:48:51Z"
lastReleaseAt: "2026-12-29T13:49:48Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 47
maintainers: ["FrankeyLing"]
openGraphImageUrl: "https://opengraph.githubassets.com/9629f9c136b76ce99db35230721064e863e2c7f4e5efc263156e0034df55ae28/FrankeyLing/steam-cdn-redir"
---

# Steam CDN Redirector

A lightweight, maintainable, data-plane-direct Steam CDN redirection tool. The current implementation is a native desktop program built with **C++20 + Qt 6 Widgets** that uses a single-threaded event loop. It does not run Node, Python, QML, or a Web frontend, and it does not proxy download traffic through the local machine.

The program does only one thing: it intercepts CDN requests sent by Steam and rewrites them in **302** responses to a more suitable CDN node. Afterward, Steam transfers data directly with the CDN.
