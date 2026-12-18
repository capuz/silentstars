---
repo: "Ianzhyh/workbuddy-to-dsh"
name: "workbuddy-to-dsh"
description: "Turn the models already logged in on the local WorkBuddy desktop app (DeepSeek / GLM / Kimi / MiniMax, etc.) into local OpenAI- and Anthropic-compatible APIs. Clients that accept a custom Base URL, such as Claude Code, opencode, Cursor, Trae, Cherry Studio, and LobeChat, can connect directly. Includes a web console and a native DeepSeek Harness plugin. Zero dependencies; listens only on 127.0.0.1."
originalDescription: "把本机 WorkBuddy 桌面端已登录的模型（DeepSeek / GLM / Kimi / MiniMax 等）变成本地的 OpenAI 与 Anthropic 兼容接口 —— Claude Code / opencode / Cursor / Trae / Cherry Studio / LobeChat 等任意支持自定义 Base URL 的客户端可直连。附网页控制台与 DeepSeek Harness 原生插件。零依赖，仅监听 127.0.0.1。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Ianzhyh/workbuddy-to-dsh"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [83]
topics: ["codebuddy", "llm-proxy", "openai-compatible", "workbuddy", "local-bridge", "cordis", "deepseek-harness", "dsh", "dsh-plugin", "ai-coding"]
stars: 127
forks: 23
openIssues: 0
closedIssues: 25
watchers: 2
contributors: 9
recentReleases: 10
createdAt: "2026-10-04T09:24:42Z"
lastCommitAt: "2026-12-18T05:41:12Z"
lastReleaseAt: "2026-10-09T01:17:23Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 37
maintainers: ["Ianzhyh", "BOIEN227", "fanyinghao"]
openGraphImageUrl: "https://opengraph.githubassets.com/5402f6280d71737583241f6a181cdff2c92e9180c28f324509383378a1d372d6/Ianzhyh/workbuddy-to-dsh"
discussionCount: 5
---

> 🌏 English summary: [README.en.md](https://github.com/Ianzhyh/workbuddy-to-dsh/blob/HEAD/README.en.md)

This bridge turns the model capabilities of local **WorkBuddy** (DeepSeek / GLM / Kimi / MiniMax, etc.) into three local interfaces: **OpenAI-compatible**, **Anthropic-compatible**, and **OpenAI Responses**. Any client that supports a custom Base URL can connect directly, including **Claude Code**, **Codex**, **opencode**, **Cursor**, **Trae**, **Cherry Studio**, **NextChat**, **LobeChat**, and **Open WebUI**.

Credentials can come from two sources: the logged-in **WorkBuddy desktop app**, or **"plugin login"** in the dsh plugin. **You can use it without ever installing the desktop app.** Just complete one authorization in the browser. Credentials are stored encrypted by the plugin: DPAPI on Windows, and a file-based key on other platforms.
