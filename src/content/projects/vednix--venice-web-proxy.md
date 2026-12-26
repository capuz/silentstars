---
repo: "Vednix/venice-web-proxy"
name: "venice-web-proxy"
description: "Unofficial OpenAI-compatible API proxy for Venice.ai web chat: use DeepSeek, GLM, Qwen and uncensored models from your Venice Pro account in Open WebUI, Jan, OpenCode, Codex, Claude Core and many more, without paid API credits. Windows, macOS, Linux."
readmeQualityOk: true
url: "https://github.com/Vednix/venice-web-proxy"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [83]
topics: ["ai-proxy", "deepseek", "glm", "glm-5-3-flash", "linux", "llm", "llm-proxy", "macos", "openai-compatible", "openai-compatible-api"]
stars: 7
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 3
createdAt: "2026-11-29T01:04:54Z"
lastCommitAt: "2026-12-26T23:40:16Z"
lastReleaseAt: "2026-12-26T23:43:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 60
maintainers: ["Vednix"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6d0e076d9d9c375c200ce102a145057185328976b7258d2c92f0bf65d80f350/Vednix/venice-web-proxy"
---

# venice-web-proxy

**Use the AI models of your venice.ai subscription in your favourite apps (Open WebUI, Jan, OpenCode, Codex and anything that talks to the OpenAI API), with the unlimited web chat instead of paid API credits.**

Venice's API is billed separately: a Pro account includes only $1 a month of API use. Chat on the venice.ai **website** is unlimited on Pro. This proxy runs on your computer (or a server), signs in to the website with your own login, and offers its models to your apps as if it were the OpenAI API.

```
Open WebUI, Jan,  ───>  venice-web-proxy  ───>  venice.ai web chat
OpenCode, Codex         (your computer           (your account,
                         or your server)          unlimited models)
```

- Text, image generation and editing models from the Venice web catalogue; availability follows the account plan. DeepSeek 1214 Unrestricted is an optional, credit-billed text model.
- Agents work: tool calls, images and documents (PDF, Word, Excel, text) go through.
- Your Venice password is never stored; the proxy keeps only your login cookie, on your machine.
