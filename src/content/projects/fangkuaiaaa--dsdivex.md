---
repo: "FangKuaiAAA/DSDiveX"
name: "DSDiveX"
description: "a voice-driven GUI computer-use agent. It drives your computer through rapid, thinking-disabled LLM rounds comparing and contrasting screenshots, with an observed action-to-action interval as low as 0.889s. It‘s so fast ！ It acts through native system APIs, with optional semantic Accessibility (AX) control"
readmeQualityOk: true
url: "https://github.com/FangKuaiAAA/DSDiveX"
language: "JavaScript"
languages: ["JavaScript", "HTML", "Swift"]
languagePcts: [44, 25, 24]
topics: ["aiagent", "aiagentic", "aiagents", "deepseek", "guiagent", "harness", "harness-ai", "llm-agent", "llm-agents", "skydive"]
stars: 76
forks: 13
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 4
createdAt: "2026-12-20T21:00:20Z"
lastCommitAt: "2026-12-28T13:35:04Z"
lastReleaseAt: "2026-12-27T12:02:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 37
maintainers: ["FangKuaiAAA", "a961282799-crypto"]
openGraphImageUrl: "https://opengraph.githubassets.com/3f36adaba60334ad7a9619d2c2d513d215835a081ef0b078928fe63a9826faab/FangKuaiAAA/DSDiveX"
---

## 无需语音按钮，无需快捷键，你只需要说话，你说，它立刻操作。
---
## 专为DeepSeek优化，大幅提升操作质量，飞快的速度--快到弹指即成。
---

 *这是一个GUI语音电脑操作AIAgent：\
 用持续的快速无思考 LLM 轮次、前后对比式截图和默认状态信息来----极限提高速度。\
 最短操作间隔0.889s*

例如：“打开我的GitHub，找到我最近的仓库”----- DSDiveX会启动浏览器，填入网址，点击文字或按钮，几秒内完成任务

### 优势
 * 快
 * `maybe_done` 和 `may_wait`提醒机制---彻底杜绝同类Agent的两个通病：
   * 1.完成任务了还在继续操作
   * 2.动画或内容加载时在同一个位置-反复重试-瞎点
  
* 专为DeepSeek优化的电脑操作教程
* 语音热词机制--系统操作项/开发者/常用专有名词----识别快速而精准
* 前所未见的美观-丝滑的UI
 
 ---

### 这里有GIF演示--没有加速
 常规测试----找GitHub仓库

（此测试开了300ms默认截图延迟，默认的100ms还要比它再快0.2秒）

 极限测试(无系统动画干扰操作)仓库分拣

* （WB在云电脑上用初版源码测的）
* （极限测试最短操作延迟0.47秒）

 **利用 DeepSeek 的 LLM 调用关闭思考后响应极快的优势构建。**

- 版本：`0.4.1`
- 平台：
  - **macOS**：Apple Silicon（arm64），Electron 38 + Swift 原生 helper + Python 语音 worker（MLX）
  - **Windows**：x64，Electron 38 + Python helper（Win32 / UIAutomation）+ Python 语音 worker（llama.cpp Vulkan）
  - 两个平台共用同一套 Agent 核心、工具 DSL 与界面；Windows 版说明见 [README.win.md](https://github.com/FangKuaiAAA/DSDiveX/blob/HEAD/README.win.md)，技术实现见 §17。
- 诚实说明：此项目目前刚做出第四个版本，可能部分功能还未完善--我将继续优化速度，改善UI界面，多语言支持………更多的功能，我希望ta有将来的发展前景！
- 欢迎大佬们加入\
（现在支持键入使用和无语音模式,加了自定义模型API（需要自行写调用参数））
