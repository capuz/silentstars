---
repo: "finkkk/Fink-Framework"
name: "Fink-Framework"
description: "Fink Framework is a lightweight game framework for Unity, developed by Fink individually. It provides a complete data pipeline, object pooling, an event system, an asset loading system, and many other commonly used features."
originalDescription: "Fink Framework是由Fink个人开发的供unity使用的轻量游戏框架。该框架提供了完整数据管线、对象池、事件系统、资源加载系统等诸多常用功能。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/finkkk/Fink-Framework"
homepage: "https://finkkk.cn/fink-framework"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["csharp", "framework", "game-framework", "unity", "unity-editor", "unity-package", "unity-tools", "unity3d", "unity-framework"]
stars: 94
forks: 13
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-11-17T03:48:52Z"
lastCommitAt: "2026-12-27T15:26:34Z"
lastReleaseAt: "2025-12-19T13:57:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 37
maintainers: ["finkkk", "webbrain-one"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1097942460/bf9a7b23-d296-4a8a-bd82-31cfddeda158"
discussionCount: 1
---

## Quick Start

The framework development project uses Unity 2022.3.62f2. Git UPM installation has been verified on Unity 2022.3 and Unity 6.7.

| Installation method | Action in Unity |
| --- | --- |
| Traditional installation | Download the `.unitypackage` from [GitHub Releases](https://github.com/finkkk/Fink-Framework/releases), then double-click it or drag it into Unity. |
| Git UPM | In **Window → Package Manager**, select **Add package from git URL**, and enter the Git URL for the desired version. |
| Offline UPM | Download the `.tgz` provided in the Release, then select **Add package from tarball** in Package Manager. |

```text
https://github.com/finkkk/Fink-Framework.git#upm-1.2.1
```

The Git URL can only be installed after the corresponding UPM tag is published. **Only one set of Fink Framework may be installed per project.** Both distribution packages bundle UniTask. If you already have a standalone UniTask, first check the dependencies of other packages before resolving the duplicate installation. UPM brings in Newtonsoft.Json through the official Unity package; if you have manually imported Newtonsoft DLLs, those duplicates also need to be resolved.
