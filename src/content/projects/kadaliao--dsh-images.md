---
repo: "kadaliao/dsh-images"
name: "dsh-images"
description: "Images for DeepSeek Harness: a generate_image tool backed by your provider's image model, and a gallery of everything drawn."
originalDescription: "Images for DeepSeek Harness: a generate_image tool backed by your provider's image model, and a gallery of everything drawn."
descriptionLang: "zh-CN"
readmeQualityOk: true
url: "https://github.com/kadaliao/dsh-images"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["deepseek-harness", "dsh-plugin", "dsh"]
stars: 39
forks: 6
openIssues: 0
closedIssues: 9
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-11-18T10:28:51Z"
lastCommitAt: "2026-12-27T16:43:14Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 40
maintainers: ["kadaliao", "kada-maintainer[bot]", "shangdao-chen"]
openGraphImageUrl: "https://opengraph.githubassets.com/9d0efd9f5c309f95735c4bfa50e9244c0c14874f746d14c0eecc57bfe8bf446a/kadaliao/dsh-images"
---

# Images

简体中文 | [English](https://github.com/kadaliao/dsh-images/blob/HEAD/README.en.md)

**要一张图，就给你一张图。**

给对话模型一个 `generate_image` 工具，用你供应商提供的生图模型出图。说一句"给发布会画张海报"，
图就出现在对话里、就在它生成的位置。画过的所有图都收在一个「图片」面板里：瀑布流浏览、放大、下载。
面板的「玩法」页收着试过效果的提示词模板：191 个内置的、你自己的、社区的，一键套用；每个玩法都能变成一段文字、
一张图，或者投稿到社区。

```
> 画一张海报：深蓝夜空下的灯塔，极简扁平风，标题写 "Night Shift"
  ▸ Completed in 24s
  [ 海报 ]
  海报画好了：深蓝夜空下的灯塔，扁平风格，标题 "Night Shift"。
```

## 安装

在 DeepSeek Harness 里加入 [DSH Plugins](https://github.com/kadaliao/dsh-plugins) 的索引（**Plugins → Discover → Sources**）：

```
https://raw.githubusercontent.com/kadaliao/dsh-plugins/main/marketplace.json
```

然后安装 **Images**。Discover 标签属于实验性的 **Custom plugin markets** 功能；看不到的话先在
**Plugins → Experimental plugins** 里打开。

不用 Discover 的话，把包名贴进插件管理器：

```
@kadaliao/dsh-images
```

也可以在终端里用 `dsh` 命令行装（桌面版用 `--profile desktop`，装完重启 Harness）：

```
dsh plugin --profile web add @kadaliao/dsh-images
```

想用还没发布的最新代码，改用 Git spec `git+https://github.com/kadaliao/dsh-images.git#main`。

装好后打开左侧栏的**图片**，点**设置**，填上生图模型（见[设置](#设置)）。安装后刷新一次页面。
