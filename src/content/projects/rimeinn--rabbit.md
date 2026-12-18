---
repo: "rimeinn/rabbit"
name: "rabbit"
description: "🐇️玉兔毫：由 AutoHotkey 实现的 Rime 输入法引擎前端"
originalDescription: "🐇️玉兔毫：由 AutoHotkey 实现的 Rime 输入法引擎前端"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/rimeinn/rabbit"
homepage: "https://rimeinn.github.io/rabbit/"
language: "AutoHotkey"
languages: ["AutoHotkey"]
languagePcts: [99]
topics: ["autohotkey", "autohotkey-v2", "rime", "rime-ime"]
stars: 129
forks: 10
openIssues: 1
closedIssues: 25
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2023-06-18T05:33:51Z"
lastCommitAt: "2026-12-18T05:10:02Z"
lastReleaseAt: "2026-07-28T06:29:18Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 46
maintainers: ["amorphobia"]
openGraphImageUrl: "https://opengraph.githubassets.com/84c481a3267e6a2531eddc27b64e1af2ce8614878faf6c898d9c0195d90c57b5/rimeinn/rabbit"
discussionCount: 4
---

# 🐇️玉兔毫

由 [AutoHotkey](https://www.autohotkey.com/) 实现的 [Rime 输入法引擎](https://github.com/rime/librime)前端

## 下载体验

> **Note**
>
> 发现程序漏洞请在 [Issues](https://github.com/rimeinn/rabbit/issues/new/choose) 反馈。使用问题可以在 [Discussions](https://github.com/rimeinn/rabbit/discussions) 讨论，或者加入 [Telegram 群聊](https://t.me/rime_rabbit)。

玉兔毫支持 Windows 10 及以上版本，可以直接解压运行，适合没有管理员权限的 Windows 环境。它不会要求安装系统输入法或写入系统范围的配置。若你拥有管理员权限，并且希望获得 Windows 上最完整、最成熟的 Rime 集成体验，建议优先选择[小狼毫](https://github.com/rime/weasel)。

### 通过发布页面下载

正式发行版会在 [Release](https://github.com/rimeinn/rabbit/releases) 页面的 Assets 中提供
`rabbit-v<版本号>-x64.zip` 和 `rabbit-v<版本号>-x86.zip`。下载与系统架构匹配的压缩包，解压到一个新建文件夹，
运行 `Rabbit.exe` 即可。

编译版提供 `rabbit-v<版本号>-compiled-x64.exe` 和 `rabbit-v<版本号>-compiled-x86.exe` 单文件下载，将 EXE 放进可写的独立文件夹后运行即可。编译版首次运行时，会向 EXE 所在目录释放资源文件。

每夜构建版可在 [`latest`](https://github.com/rimeinn/rabbit/releases/tag/latest) 页面下载。

### 通过 [scoop](https://scoop.sh/) 安装

```PowerShell
scoop bucket add siku https://github.com/amorphobia/siku
# 正式发行版
scoop install siku/rabbit
# 每夜构建版
scoop install siku/rabbit-nightly
```

## 界面预览

玉兔毫的现代候选窗提供三种布局，可以在 `rabbit.custom.yaml` 的 `style/layout/type` 中选择：
