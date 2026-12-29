---
repo: "PythonnotJava/RemindAI"
name: "RemindAI"
description: "RemindAI Agent is designed to be lightweight, fast, and powerful."
originalDescription: "RemindAI Agent is designed to be lightweight, fast, and powerful."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/PythonnotJava/RemindAI"
homepage: "https://www.robot-shadow.cn/extend/remindai/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [67]
topics: ["agent", "llm", "memory", "rust", "tauri2", "react"]
stars: 204
forks: 6
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-06-11T14:05:39Z"
lastCommitAt: "2026-12-29T11:55:40Z"
lastReleaseAt: "2026-12-29T11:59:36Z"
status: "thriving"
tags: []
healthScore: 99
undervaluedScore: 18
maintainers: ["PythonnotJava"]
openGraphImageUrl: "https://opengraph.githubassets.com/c36b2b4f964dc1164700675381b560ff2bcd7b6e939f992cd4613a0727dd7a39/PythonnotJava/RemindAI"
---

## 更新解读

> 须知：我们没有做V1版本的配置和记录兼容，请见谅。

RemindAI V2采用rust+Tauri2.0实现，兼具性能和速度（**启动内存占用仅仅8.7MB**）。

这次更新，除了架构上，我们带来了**更强大的Herness工程**，并且砍掉了大部分没有用的功能，欢迎体验。

我们目前仍仅提供Windows测试的编译版本，其他系统请根据依赖自行测试编译。对于软件本地完整依赖（包含Herness工具依赖）请阅读[dependencies.txt](https://github.com/PythonnotJava/RemindAI/blob/HEAD/dependencies.txt)。

[下载 Windows 便携版](https://github.com/PythonnotJava/RemindAI/releases/latest) · [快速上手](https://github.com/PythonnotJava/RemindAI/blob/HEAD/how_to_work.md) · [插件、MCP 与版本切换](https://github.com/PythonnotJava/RemindAI/blob/HEAD/how-to-design/agent-extensions.md) · [更新记录](https://github.com/PythonnotJava/RemindAI/blob/HEAD/CHANGELOG.md)

## 软件绑定技术库或者软件说明（按随机顺序）

- [archify](https://github.com/tt-a1i/archify)：提供的`\archify`命令根据上下文内容进行流程图生成
- [rtk](https://github.com/rtk-ai/rtk)：内置`rtk`命令用于token节省
- [ripgrep](https://github.com/BurntSushi/ripgrep)：增强匹配的实用工具
- [qdrant](https://github.com/qdrant/qdrant)：配合长期记忆进行快速索引
- [hiyori_free](https://www.live2d.com/en/learn/sample/momose-hiyori/)：我们从V1版本的像素精灵图换成了更为精致live2d模型，从而给软件带来了丰富灵魂。该素材`hiyori_free`仅为演示参考，请尊重版权许可。

## 致谢

- 感谢 **Yu** 为 RemindAI 设计了精巧灵动的 Logo，为产品注入了鲜活的生命力。

## 旅程

RemindAI创建于2026.03，为了工作需要或者明显bug反馈时我可能会更新且可能偶尔同步一下源代码。
