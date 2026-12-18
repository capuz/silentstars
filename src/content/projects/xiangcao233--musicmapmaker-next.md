---
repo: "xiangCaO233/MusicMapMaker-Next"
name: "MusicMapMaker-Next"
description: "Next Implement For MusicMapMaker"
readmeQualityOk: true
url: "https://github.com/xiangCaO233/MusicMapMaker-Next"
language: "C++"
languages: ["C++"]
languagePcts: [88]
stars: 9
forks: 2
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2025-12-28T16:43:43Z"
lastCommitAt: "2026-12-18T09:55:01Z"
lastReleaseAt: "2026-11-22T13:58:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 81
maintainers: ["xiangCaO233"]
openGraphImageUrl: "https://opengraph.githubassets.com/5562bf91760a4d1508bbfaa57df29be9a5e60e033c35c9da5ef0b3cc3cda2373/xiangCaO233/MusicMapMaker-Next"
---

## 预览 / Preview

| 默认暗色主题 / Default dark theme | 默认亮色主题 / Default light theme |
| --- | --- |
|  |  |

---

## 简体中文

### 下载与安装

Windows 与 Linux 正式产物是单可执行文件：下载后可放在任意目录直接运行，无需安装程序。首次启动会在用户目录下的 `.config/mmm` 创建配置、日志和自动同步的运行资源，因此移动主程序不会丢失用户配置。macOS 遵循平台分发规则，提供 DMG 和 `.app` ZIP，而不是裸 Mach-O 文件。

- [官方网站](https://mmm.xiang233.top)：项目主页与最新版本信息。
- [官方下载页](https://mmm.xiang233.top/download)：Windows、Linux 和 macOS 正式产物直达下载。
- [反馈主页](https://feedback.xiang233.top)：问题反馈与建议入口。
- [GitHub 仓库](https://github.com/xiangCaO233/MusicMapMaker-Next)：源代码、提交记录与开发进度。

#### Debian / Ubuntu：添加软件源与安装

打开 [Linux 下载页](https://mmm.xiang233.top/apt/)，下载 DEB 后，在下载目录执行：

```bash
sudo apt install ./musicmapmaker-next_0.6.2-2_amd64.deb
```

安装时会自动添加 MMM 软件源。之后使用系统软件管理器更新，或执行：

```bash
sudo apt update
sudo apt upgrade musicmapmaker-next
```

#### Gentoo

按照 [Gentoo overlay 安装说明](https://github.com/xiangCaO233/mmm-gentoo-overlay#中文) 添加仓库，然后选择安装：

- `app-editors/musicmapmaker-next-bin`：直接安装二进制版。
- `app-editors/musicmapmaker-next`：从最新 `ci` 分支源码编译。

#### 我该下载哪个版本？

各版本功能相同，区别主要在目标平台、ABI、C/C++ 运行时和编译器优化器。发布构建统一使用 `RelWithDebInfo`：开启发布级优化并保留调试符号；它不是 `Debug` 构建。编译器之间不存在对所有谱面和硬件都成立的固定性能排名。
