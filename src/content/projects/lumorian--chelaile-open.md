---
repo: "Lumorian/chelaile-open"
name: "chelaile-open"
description: "Open-source Android clone client of 车来了 7.6.8 (pure Java, no Gradle)"
originalDescription: "车来了 7.6.8 的开源 Android 复刻客户端（纯 Java，无 Gradle）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Lumorian/chelaile-open"
homepage: "https://github.com/Lumorian/chelaile-open"
language: "Java"
languages: ["Java", "TypeScript"]
languagePcts: [61, 35]
topics: ["android", "chelaile", "java", "public-transit", "reverse-engineering"]
stars: 37
forks: 3
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-11-08T10:37:22Z"
lastCommitAt: "2026-12-29T13:19:21Z"
lastReleaseAt: "2026-12-29T07:14:12Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 34
maintainers: ["Lumorian"]
openGraphImageUrl: "https://opengraph.githubassets.com/5be516cb77207800a1deef6c11e4b3fde85f55264922a332d296db1c4ce4cf19/Lumorian/chelaile-open"
---

# 车来了 · 开放版（Android）

## ⚠️ 免责声明

**本仓库发布的内容仅用于个人学习、技术研究与交流，未获得任何相关权利方、应用开发者或服务运营方的授权、许可或认可。请勿将本项目用于商业用途、非法用途或侵犯他人合法权益的用途。**

本项目为独立实现的逆向学习项目，与任何相关公司、应用开发者或服务运营方均无关联。使用本项目可能违反相关服务条款或适用法律法规，由此产生的任何风险、损失或法律纠纷均由使用者自行承担，与作者无关。

本项目不包含原应用的二进制文件、源代码、广告、账号系统或统计 SDK；仓库内 APK 仅为技术验证与学习交流产物，请于下载后 24 小时内自行删除。

> 一个从 APK 逆向出发、完全独立实现的开源实时公交 Android 客户端。
>
> 目标应用：**车来了 7.6.8**（com.ygkj.chelaile.standard，versionCode 436）
>
> GitHub：https://github.com/Lumorian/chelaile-open

---

## 这是什么

「车来了」是一款国内主流的实时公交 App，核心代码用娜迦（SecNeo）DexHelper 加固。本项目没有硬脱壳，而是从 APK 字符串池与公开 H5 流量中还原出同一套网关协议，然后用**纯 Java + Android SDK** 重写了一个可运行的客户端。

交付形态是 **Android APK**，不是网页套壳：

- 无 Gradle、无 AndroidX、无 Kotlin、无第三方运行时依赖；
- 一个约 82 KB 的 APK，直接调用线上网关；
- 附近线路、搜索、线路详情、发车时刻表、换向、收藏、上下车提醒、本机历史到站；
- 深色/亮色界面与四档字号，无广告、无登录、无埋点、无上传。

仓库里的 TypeScript protocol/server/web/CLI 是最初的协议研究与调试实现，保留下来用于对照和抓包复现，**不是**本项目的交付客户端。
