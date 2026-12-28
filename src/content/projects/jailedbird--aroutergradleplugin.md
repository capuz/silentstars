---
repo: "JailedBird/ArouterGradlePlugin"
name: "ArouterGradlePlugin"
description: "Arouter auto register plugin for AGP7.4+ & AGP8"
readmeQualityOk: true
url: "https://github.com/JailedBird/ArouterGradlePlugin"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["arouter", "autoregister", "apg8", "transform"]
stars: 120
forks: 23
openIssues: 0
closedIssues: 17
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2023-05-24T11:14:27Z"
lastCommitAt: "2023-05-24T11:14:27Z"
lastReleaseAt: "2024-01-31T14:53:31Z"
status: "archived"
tags: []
healthScore: 65
undervaluedScore: 25
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/ded52b1c0c4c7f5607cd84bb4a72c6696c5ad402c91525d66f08bde28406710d/JailedBird/ArouterGradlePlugin"
---

# ArouterGradlePlugin

## 简介

本插件可实现AGP7.4+和AGP8下[ARouter](https://github.com/alibaba/ARouter)框架自动化插桩，使用方法和`com.alibaba:arouter-register` 完全一致，无缝替换；

## 更新说明

2026/01/12，更新 支持Java21  [`1.0.3`]

- 说明：感谢 [jjjjjjava](https://github.com/jjjjjjava)  提交对 Java21的PR [https://github.com/JailedBird/ArouterGradlePlugin/pull/16](https://github.com/JailedBird/ArouterGradlePlugin/pull/16) 修复，升级对应ASM版本 & Java支持版本，有需求的朋友可以先试试 1.0.3 版本；

  

2025/03/24，更新

- 说明：[issue 5](https://github.com/JailedBird/ArouterGradlePlugin/issues/5) 修复，解决多个Transform插件编译错误，并在demo工程中更新AGP8.1示例；
- 根因：宿主工程中低版本AGP存在bug，导致多个issue5中的多插件输出目录相同，产生写入冲突；
- 解决：宿主工程升级到AGP8.1+, 多个transform的产物生成目录会根据taskName自动区分，完成修复；
- 特别说明：仅需更新宿主工程AGP，无需更新此插件；

最新版本1.0.2, 修复和优化

- debug阶段支持禁用插桩
- ASM5->ASM7
- 新增混淆规则配置 （需要手动配置）

为了不影响篇幅，请到最底部查阅详细内容；

## 导入方法

插件发布在 [ArouterPlugin](https://plugins.gradle.org/plugin/io.github.JailedBird.ARouterPlugin) ，点开即可查阅最全面的插件导入方式；

**Koltin**

Using the [plugins DSL](https://docs.gradle.org/current/userguide/plugins.html#sec:plugins_block):

```kotlin
plugins {
    id("io.github.JailedBird.ARouterPlugin") version "1.0.2"
}
```
