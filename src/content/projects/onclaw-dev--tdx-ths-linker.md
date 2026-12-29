---
repo: "onclaw-dev/tdx-ths-linker"
name: "tdx-ths-linker"
description: "Provides code-linkage preview capability for AI applications such as the DeepSeek Harness. Because viewing K-line charts subjectively is most intuitive in mainstream trading software, it was first implemented in C++ to link with \"同花顺\" (THS) and \"通达信\" (TDX). To reuse it across different platforms, it was then adapted for all scenarios: tdx-ths-linker provides unified stock code reading and setting linkage for TDX and THS across Web, Node/Electron, Python, and native Windows programs, via a shared C++ runtime. Currently only Windows x64 is supported."
originalDescription: "为deepseek harness这类AI应用，提供代码联动预览能力。因为主观看K线，还是主流的交易软件最直观。 所以就用c++实现了联动“同花顺”“通达信”联动。但又很想在不同端复用，于是就做了全场景适配，tdx-ths-linker 通过一套共享 C++ runtime，为 Web、Node/Electron、Python 和 Windows 原生程序提供统一的通达信、同花顺股票代码读取与设置的联动能力。 当前仅支持 Windows x64。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/onclaw-dev/tdx-ths-linker"
language: "C++"
languages: ["C++"]
languagePcts: [51]
topics: ["linker-symbol", "tdx", "ths"]
stars: 6
forks: 4
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-09T06:29:38Z"
lastCommitAt: "2026-12-29T17:38:41Z"
lastReleaseAt: "2026-12-17T06:39:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 66
undervaluedScore: 45
maintainers: ["onclaw-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/eba87f3346b7d0a157b20b29174e7e560d7807b9b2e45f0de6567dfd3186a300/onclaw-dev/tdx-ths-linker"
---

# TDX / THS Linker

On Windows x64, read the stock codes currently displayed by TDX and THS, or switch to a specified security from web pages, scripts, and the command line. The project does not provide market data, security recommendations, or trading features.

Versions <=0.2.4 have a design bug and insufficient stability.

Version 0.2.5 refactors the design, simplifies the protocol, and introduces the ability to use custom TDX and THS blocks (sectors).

## A Note from the Developer

When using AI applications such as DeepSeek Harness, you often see a stock selection or analysis logic worth verifying, and you want to immediately preview its corresponding K-line characteristics. But copying code one by one and entering it into trading software manually is very tedious. If an AI or tool could submit the code, so that you only need to click with the mouse to quickly view the results in familiar trading software, the verification process would naturally become much smoother.
