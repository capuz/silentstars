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
lastCommitAt: "2026-12-03T02:58:56Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 90
undervaluedScore: 60
maintainers: ["moeheart"]
openGraphImageUrl: "https://opengraph.githubassets.com/9d8e9bd324e618344d245372e143f9b4a25d185da6e4d64e38d214df847cd46b/moeheart/jx3bla"
---

# JX3 Sheriff (formerly JX3 Battle Log Analyser, healer review)

JX3 **B**attle **L**og **A**nalyser v9.0.4

A framework for in-depth analysis of JX3 battle reviews from Mingyi fights, with support for jcl/jx3dat review files.

9.0 uses a Qt 6 desktop interface. The main window lists battles by character and supports manual and live parsing, opening historical records, and local name masking. Team statistics show rDPS, nDPS, rHPS and tHPS side by side. Personal skills and the Tian Chengsi preset range let you view online percentiles and sample counts for Tongxin Fa (同心法). [9.0 interface guide](https://github.com/moeheart/jx3bla/blob/HEAD/docs/9.0/界面与验收.md)

## Usage

`python3 MainWindow.py`

Or use the release version.

[JX3 Sheriff official release page · Download Windows client](https://jx3bla.moeheart.cn/release/)

[View the changelog from 8.16.0 onward](https://jx3bla.moeheart.cn/changelog/)

The new version only supports the 50-level Cangsheng Zhushi live server, for logs from October 29, 2026 onward. The program uses current live-server data uniformly, does not check log dates, and does not switch to old levels or test-server calculations.
