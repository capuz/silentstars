---
repo: "yuzeis/YSLZMKouWardrobeAutoAnalyzer"
name: "YSLZMKouWardrobeAutoAnalyzer"
description: "Wardrobe Auto Collector for 《以闪亮之名》"
originalDescription: "以闪亮之名衣柜自动收集器"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/yuzeis/YSLZMKouWardrobeAutoAnalyzer"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-20T23:55:06Z"
lastCommitAt: "2026-12-12T18:46:44Z"
lastReleaseAt: "2026-07-21T01:03:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 23
maintainers: ["yuzeis", "wusa20078688-star"]
openGraphImageUrl: "https://opengraph.githubassets.com/a2100beb92fcb28ed26e96c169eb3394a978e9eefe47df220d8a01598bc6f61a/yuzeis/YSLZMKouWardrobeAutoAnalyzer"
---

# YSLZMKouWardrobeAutoAnalyzer

A read-only traffic capture, wardrobe analysis, and WeChat mini-program import data generation tool for the Windows PC version of 《以闪亮之名》.

- Version: `Ver1.2 rc1`
- Codename: `Glücksblätterteig`
- Platform: Windows 10/11 x64
- Official release: completely free, with public source code
- Official source repository: [yuzeis/YSLZMKouWardrobeAutoAnalyzer](https://github.com/yuzeis/YSLZMKouWardrobeAutoAnalyzer)

The program passively reads the local game traffic through Scapy and Npcap. It does not perform gacha pulls, inject or replay requests, operate WeChat, or upload any data. On normal startup, it first requests administrator privileges. The raw PCAP and the continuously updated `report.json` are saved locally in `%LOCALAPPDATA%\YKAAuto`. After the final report and WeChat export data have been written to disk, the program automatically deletes the session's PCAP.
