---
repo: "ssmengyan/MoviePilot-Plugins-AV"
name: "MoviePilot-Plugins-AV"
description: "MoviePilot v3 Plugin Repository · AV Resource Assistant (AVHelper): code discovery, subscriptions, torrent selection and download, and library import tracking. For study and research use only; commercial use is prohibited."
originalDescription: "MoviePilot v3 插件仓库 · AV 资源助手（AVHelper）：番号发现、订阅、选种下载与入库标记。仅供学习研究使用，禁止商用。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ssmengyan/MoviePilot-Plugins-AV"
language: "Python"
languages: ["Python", "Vue", "TypeScript"]
languagePcts: [53, 27, 20]
topics: ["javdb", "moviepilot", "moviepilot-plugin", "plugin", "moviepilot-v3"]
stars: 27
forks: 3
openIssues: 0
closedIssues: 10
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-11T13:08:31Z"
lastCommitAt: "2026-12-29T07:57:46Z"
lastReleaseAt: "2026-12-26T20:46:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 49
maintainers: ["ssmengyan", "LightYear512"]
openGraphImageUrl: "https://opengraph.githubassets.com/e1fb7b91ffbd27977334b89e8e2392c8e4c46aa111706b08498a3c044efaef41/ssmengyan/MoviePilot-Plugins-AV"
---

# AVHelper · AV Resource Assistant

In MoviePilot v3, find titles by actor or code (番号), compare versions across sites, look up subtitles, and track subscriptions, downloads, and library import progress.

[Installation](#安装) · [First Use](#第一次使用) · [Common Actions](#常用操作) · [Changelog](https://github.com/ssmengyan/MoviePilot-Plugins-AV/releases)





## Installation

Requires **MoviePilot v3 (3.1.0 or later)**. In “Settings → Plugins”, add the following address as a third-party plugin repository.

```text
https://github.com/ssmengyan/MoviePilot-Plugins-AV
```

After saving, refresh the plugin marketplace, search for **AV Resource Assistant**, then install and enable it. You can update it later directly from the plugin management page.

Place `package.v3.json` and the complete `plugins.v3/avhelper/` directory in a local repository. Set MoviePilot's `PLUGIN_LOCAL_REPO_PATHS` to the root directory of the repository that contains `package.v3.json`.


## First Use

Open **Discovery Charts → Connection Check**. If the charts fail to load, this panel expands automatically. **If you only want to browse the charts, you can skip the download and media library settings for now.**
