---
repo: "extrame/xls"
name: "xls"
description: "Pure Golang xls library"
readmeQualityOk: true
url: "https://github.com/extrame/xls"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 357
forks: 244
openIssues: 40
closedIssues: 31
watchers: 20
contributors: 8
recentReleases: 0
createdAt: "2015-03-06T03:33:22Z"
lastCommitAt: "2026-12-16T02:12:54Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 79
undervaluedScore: 24
maintainers: ["extrame", "hudbrog", "AntoniKwok"]
openGraphImageUrl: "https://opengraph.githubassets.com/834fb0888411456b3a9342ce6315d5b03dcd8bb366102e191abdcc274005a118/extrame/xls"
---

# xls

Pure Golang xls library writen by [Rongshu Tech (chinese)](http://www.rongshu.tech), based on libxls. 

Thanks for contributions from Tamás Gulácsi @tgulacsi, @flyin9.

# Maintenance status

A change in my job means I no longer work with spreadsheet files as often as before, which has made maintaining this library difficult. Thanks to AI, I'm picking the work up again: a new round of fixes for the long-standing issues and pull requests in this repository is on the way.

因作者工作变动，日常解析文件的工作变少，维护这个库变得困难。不过感谢 AI，最近会借助 AI 继续推动本库的修正。

# Basic Usage

* Use **Open** function for open file
* Use **OpenWithCloser** function for open file and use the return value closer for close file
* Use **OpenReader** function for open xls from a reader, you should close related file in your own code

* Follow the example in GoDoc
