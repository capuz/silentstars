---
repo: "AxiuCN/Axiu-Plugin"
name: "Axiu-Plugin"
description: "TRSS-Yunzai v3 Stoken ecosystem comprehensive feature plugin: miHoYo account and Cookie management, automatic check-in, gacha record and endgame challenge queries"
originalDescription: "TRSS-Yunzai v3 Stoken 体系综合功能插件：米游社账号与 Cookie 管理、自动签到、抽卡记录与终局挑战查询"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/AxiuCN/Axiu-Plugin"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [87]
stars: 6
forks: 3
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-04-13T14:54:02Z"
lastCommitAt: "2026-12-26T12:01:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 71
maintainers: ["AxiuCN", "FurinaWai77"]
openGraphImageUrl: "https://opengraph.githubassets.com/afec32e6c27a8c1f9400e89d06a55f6ca78079ab1bcd895859d03507df30571f/AxiuCN/Axiu-Plugin"
---

# Axiu-Plugin / 阿修插件

A comprehensive feature plugin for the TRSS-Yunzai v3 Stoken ecosystem. It provides QR code login, miHoYo community (米游社) check-in, 过码 (verification passing), gacha record, endgame challenge, automatic group-join review, proxy messaging, and more. It also consolidates and replaces most of the features of [genshin](https://github.com/yoimiya-kokomi/Miao-Yunzai/tree/master/plugins/genshin).

> MCSM panel management has moved to the standalone plugin [MCSM-Plugin](https://github.com/AxiuCN/MCSM-Plugin).

## Installation

Run the following in the Yunzai root directory (choose one source):
```bash
# Github
git clone --depth=1 https://github.com/AxiuCN/Axiu-Plugin.git ./plugins/Axiu-Plugin/

# Gitee
git clone --depth=1 https://gitee.com/AxiuCN/Axiu-Plugin.git ./plugins/Axiu-Plugin/

# Gitcode
git clone --depth=1 https://gitcode.com/AxiuCN/Axiu-Plugin.git ./plugins/Axiu-Plugin/

# Common to all three sources: pull the verification submodule (optional) + install dependencies
git -C ./plugins/Axiu-Plugin submodule update --init -- tool/test_nine/test_nine
pnpm install --filter=Axiu-Plugin
```
