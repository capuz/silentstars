---
repo: "chang416/Qwen4-Max-Astra"
name: "Qwen4-Max-Astra"
description: "🚀 Qwen4-Max-Astra (Formosa Edition) 🇹🇼 — Traditional Chinese Uncensored Qwen4-35B-A3B for 8 GB GPUs | 4.5×–6.1× Faster Decode (17.7→147 tok/s), 9.2× Prefill (435→4,005 tok/s), 0% Refusal, 0 Simplified/EN Leak & Cognition 3.0"
readmeQualityOk: true
url: "https://github.com/chang416/Qwen4-Max-Astra"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["8gb-vram", "agentic-ai", "basalt", "local-llm", "lora-merge", "nvfp4", "qwen4", "rtx-5060", "taiwan", "traditional-chinese"]
stars: 102
forks: 10
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-12-14T11:19:48Z"
lastCommitAt: "2026-12-16T09:08:34Z"
lastReleaseAt: "2026-12-14T12:13:31Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 16
maintainers: ["chang416"]
openGraphImageUrl: "https://opengraph.githubassets.com/7a3be820f385906d5d215d050cdbb5a723317fe8e298ebdba8cef88934b882c6/chang416/Qwen4-Max-Astra"
---

# 🚀 Qwen4-Max-Astra 🇹🇼

### 專為繁體中文打造的 8 GB 顯卡最強無審查 AI 引擎（Formosa Edition）
### Qwen4-Max-Astra — 4.5×–6× Faster Decode · 9.2× Prefill · 0% Refusal · 0 Simplified/EN Leak on a Single 8 GB RTX 5060

**[📖 繁體中文完整介紹](#-繁體中文完整介紹)** · **[🌐 Full English Documentation](#-english-documentation)** · **[⚡ 6 分鐘純 CPU 一鍵重現](#-一鍵重現-qwen4-max-astra)** · **[📊 實測 JSON 證據](https://github.com/chang416/Qwen4-Max-Astra/blob/HEAD/benchmarks/results/)**

---

## 📖 繁體中文完整介紹

### 為什麼是 **Qwen4-Max-Astra**？專為繁體中文而生

同樣是一張消費級 **RTX 5060 8 GB + 32 GB RAM** 桌機，原版 `Qwen4-35B-A3B` 剛裝好時給繁體中文使用者的體驗幾乎是災難：
- **慢到懷疑人生**：早期預設 8 GB 部署生成只有 **17.7–24.1 tok/s**，讀一份 16K 長文件要乾等 **34.1 秒（435 tok/s）**，上下文卡死在 **32K**；
- **簡體滿屏、英漏不斷**：就算明令台灣繁體中文，原版裸測每萬字仍狂漏 **238 個簡體字**、動不動夾雜英文單字；而舊式暴力封鎖簡體字頭又會把**日文新字體漢字（国、学、駅）全部炸毀**；
- **瘋狂說教拒答**：資安研究、滲透教學、創作反派台詞一律擋下，拒答率高達 **97%**（$`\frac{97}{100}`$）。

**Qwen4-Max-Astra（Formosa Edition）** 從 **權重層（FP32 TSV-M 三強正交融合＋DAQ 再量化）× 引擎層（Basalt v0.7.3 8 GB 駐留調校）× 代理層（Cognition 3.0 測試期推理與自演化記憶）** 三層全面重造——**不需要 A100/H100 訓練卡、零雲端 API 費**，直接把同一台 8 GB 桌機推到跨世代的誇張水準！

---
