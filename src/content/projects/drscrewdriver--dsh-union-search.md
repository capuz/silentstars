---
repo: "drscrewdriver/dsh-union-search"
name: "dsh-union-search"
description: "Union web search plugin for DeepSeek Harness: free keyless engines + paid search APIs, smart routing, SearXNG multi-instance, advance_fetch DOM-to-Markdown (npm: @drscrewdriver/dsh-union-search)"
readmeQualityOk: true
url: "https://github.com/drscrewdriver/dsh-union-search"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [56, 41]
topics: ["deepseek-harness", "dsh", "dsh-bundle", "dsh-plugin", "javascript"]
stars: 41
forks: 3
openIssues: 2
closedIssues: 4
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-10-21T12:45:04Z"
lastCommitAt: "2026-12-27T15:39:26Z"
lastReleaseAt: "2026-10-22T12:23:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 81
undervaluedScore: 41
maintainers: ["drscrewdriver"]
openGraphImageUrl: "https://opengraph.githubassets.com/6dfd605dcef0bfdfa2c7ffd8f1fc0456796cfb78a631d3382f4d859bbfdf0faf/drscrewdriver/dsh-union-search"
---

# dsh-union-search

**DeepSeek Harness 联合搜索插件（原 dsh-free-search）—— 免费搜索与多种专业付费搜索 API 的联合体。** 一个给 DeepSeek Harness (dsh) 添加多引擎搜索 provider 的插件，注册进 `ctx.web` seam。内置 `web_search` 工具自动选用，支持网页设置页切换引擎、配置 API key、一键测试所有引擎、弹出式命令切换引擎。免费引擎开箱即用、零成本；也支持接入多种专业付费搜索 API（Perplexity / DeepSeek 官方 / Kimi / 智谱 / 博查 / 秘塔 / 豆包 / You.com / OpenAI / Gemini / Claude / Grok 等）提升结果质量。

[中文](#中文) · [English](#english)

---

## 中文


### 为什么需要它

dsh 默认的搜索 provider 依赖 DeepSeek 官方 API key（`DEEPSEEK_API_KEY`）。如果你：
- 没有（或不想用）DeepSeek 官方 key，
- 用的是 opencode-go 这类网关（其 OpenAI 兼容端点不支持 `web_search` 工具），

……那么内置搜索必然失败，agent 会告诉你"无法联网"。

这个插件提供多个免费引擎 + 多种专业付费搜索 API + 自动回退：不配任何 key 开箱即用，彻底摆脱 DeepSeek 官方 key 的依赖；配置付费 key 后可获得更高额度与更专业的搜索质量。

### 特性

- **免费 + 付费联合** —— 多个零成本免费引擎（无需 key、无需注册）+ 多种专业付费搜索 API（Perplexity / DeepSeek 官方 / Kimi / 智谱 / 博查 / 秘塔 / 豆包 / You.com / OpenAI / Gemini / Claude / Grok 等）；只用免费引擎零成本，配付费 key 提质提额
- **多引擎可选**：DuckDuckGo（html/lite）、Bing、SearXNG（元搜索，支持自定义实例）、AnySearch、Exa、Tavily、Keenable、Firecrawl、Parallel、Perplexity、SerpBase、Serply、DeepSeek 官方、You.com、百度千帆、Kimi、阿里云百炼、火山联网搜索（豆包搜索）、知乎全网/站内（`zhihu_global`/`zhihu_site`，经知乎开放平台 MCP）、智谱 Web Search（`zhipu`，普通平台…
