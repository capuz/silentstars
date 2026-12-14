---
repo: "henjicc/say-it"
name: "say-it"
description: "Free open-source AI voice tool for offline/cloud dictation, polishing, voice rewrite, screen assistant & subtitles"
originalDescription: "开源免费 AI 语音工具：本地离线/在线听写润色、悬浮球、选区改写、看屏助手与字幕校对 | Free open-source AI voice tool for offline/cloud dictation, polishing, voice rewrite, screen assistant & subtitles"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/henjicc/say-it"
homepage: "https://sayit.henjihenji.com/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [65, 26]
topics: ["ai", "dictation", "local-llm", "rust", "speech-to-text", "subtitles", "tauri", "voice-typing"]
stars: 142
forks: 14
openIssues: 2
closedIssues: 10
watchers: 0
contributors: 5
recentReleases: 4
createdAt: "2026-07-01T15:30:22Z"
lastCommitAt: "2026-12-14T19:56:19Z"
lastReleaseAt: "2026-12-12T16:39:48Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 97
undervaluedScore: 36
maintainers: ["henjicc"]
openGraphImageUrl: "https://opengraph.githubassets.com/71ad536f60dc1c679e85ac0dd0ae8a5c9dba263f6be00ca7e41b0797d5ccabb5/henjicc/say-it"
---

# 说吧!

  **开源免费的全能 AI 语音工具 · 说了，就写好了**

---

**说吧！** 是一款免费开源的桌面端 AI 语音工具。

集**语音听写与智能润色、晃鼠悬浮球、选区改写、智能助手、音视频字幕生成校对、实时双语字幕与会议记录**于一身——既可以完全离线使用本地模型，也可以随时接入主流在线模型，关掉主窗口后自动在托盘里安静待命。

---

## ✨ 核心功能

- **开口即成文，自动去口误顺句式**：按快捷键开口说话，自动识别并剔除口头语、补全标点，结合当前屏幕内容纠错后直接上屏。
- **全本地语音识别 + 独家微调润色**：
  - 内置多款离线语音识别模型（`Cohere Transcribe 2`、`Qwen3-ASR`、`Fun-ASR-Nano`、`SenseVoice` 等），断网也能高精度识别。
  - 配套基于**通义千问（Qwen）**微调的 **`SayIt-Polish`** 听写润色模型（轻量 / 均衡 / 旗舰三档），忠实整理口述内容，不胡编、不跑题。
- **边说边整理，比在线润色更快**：使用本地润色模型时，语音识别与润色整理同步推进，日常短句松手瞬间就能出字（`< 0.5 秒`），长段口述片刻成文。
- **同样支持主流在线模型**：内置或一键接入阿里云百炼、火山引擎、OpenAI、Anthropic、Google Gemini、DeepSeek、Kimi、智谱 GLM、Groq、MiniMax 等服务，也支持通过 `.sayit` 扩展自由接入更多平台。
- **晃动鼠标呼出悬浮球**：不碰键盘也能随时开口，晃一下鼠标即可在指针旁呼出悬浮球听写；同时支持快捷键点按/长按、输入框快速连击唤起与自动意图识别。
- **选中文字，开口就能改**：框选任意软件里的文字并直接说出修改要求（如「改得正式一点」「翻译成英文」「精简为要点」），处理完原地替换。
- **智能助手，看屏即答**：自动理解当前屏幕内容，直接开口提问，答案通过轻量浮窗贴近显示，不打断正在做的事。
- **字幕生成与波形校对**：导入本地音视频即可自动生成精准时间轴字幕，内置波形编辑器、文稿对齐与一键导出 `SRT` / `VTT`；同时支持电脑声音实时双语字幕（桌面 / OBS）与会议录音纪要。
- **简易 / 专业双模式与自动更新**：默认提供上手即用的简易界面，需要细调时一键切换专业模式（分软件听写方案、热词词库、模型对比、历史学习）；支持软件与本地模型自动检查更新，国内镜像优先下载。

---

## 🖼️ 界面预览

---
