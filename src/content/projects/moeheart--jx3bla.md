---
repo: "moeheart/jx3bla"
name: "jx3bla"
description: "JX3 Battle Log Analyse"
originalDescription: "JX3 Battle Log Analyse"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/moeheart/jx3bla"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook"]
languagePcts: [81]
stars: 30
forks: 12
openIssues: 0
closedIssues: 3
watchers: 3
contributors: 5
recentReleases: 0
createdAt: "2020-04-02T14:09:51Z"
lastCommitAt: "2026-12-07T10:34:54Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 91
undervaluedScore: 60
maintainers: ["moeheart"]
openGraphImageUrl: "https://opengraph.githubassets.com/9d8e9bd324e618344d245372e143f9b4a25d185da6e4d64e38d214df847cd46b/moeheart/jx3bla"
---

# JX3 Sheriff (formerly 剑网三战斗日志分析 / JX3 Battle Log Analysis, 奶歌复盘 Healer Song Review)

JX3 **B**attle **L**og **A**nalyser v9.0.6

A framework for in-depth analysis of 茗伊 battle reviews in JX3, including support for jcl/jx3dat review files.

9.0 uses a Qt 6 desktop interface. The main window lists battles by character and supports manual and real-time parsing, opening history records, and local name masking. Team statistics show rDPS, nDPS, rHPS, and tHPS side by side. Personal skill and 田承嗣 preset ranges show online percentiles and sample counts for 同心法. [9.0 Interface Usage Guide](https://github.com/moeheart/jx3bla/blob/HEAD/docs/9.0/界面与验收.md)

## Usage

`python3 MainWindow.py`

Or use the release version.

[JX3 Sheriff Official Release Page · Download Windows Client](https://jx3bla.moeheart.cn/release/)

[View the changelog from 8.16.0 onward](https://jx3bla.moeheart.cn/changelog/)

The new version only supports the 50-level 苍生铸世 official live server and should be used with logs dated after October 29, 2026. The program uses current official live server data uniformly, does not check log dates, and does not switch to old levels or the 体服 (test server) calculation.
