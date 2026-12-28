---
repo: "tgds100/SuperEdge"
name: "SuperEdge"
description: "A lightweight VLESS-over-WebSocket node service deployed on Cloudflare Workers. Supports direct connection, ProxyIP fallback, local/global SOCKS5 and HTTP proxies; built-in enhanced node generation panel (automatically recognizes proxy links, one-click copy, reset)."
originalDescription: "一个部署在 Cloudflare Workers 上的轻量级 VLESS-over-WebSocket 节点服务。 支持直连、ProxyIP 备用、局部/全局 SOCKS5 与 HTTP 代理； 内置增强节点生成面板（自动识别代理链接、一键复制、重置）。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/tgds100/SuperEdge"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 21
forks: 9
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-29T07:49:18Z"
lastCommitAt: "2026-12-26T14:36:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 34
maintainers: ["tgds100"]
openGraphImageUrl: "https://opengraph.githubassets.com/62afc146cc02f8ad7ed0f2fbf3fff32fd950033b9c36dd6921e581a69191950e/tgds100/SuperEdge"
discussionCount: 0
---

# SuperEdge-Pro

A single-file proxy node for Cloudflare Workers that supports both VLESS and Trojan protocols over WebSocket over TLS transport. It includes a visual management panel and a disguise site. It has zero third-party runtime dependencies and requires no KV binding, no environment variable configuration, and no wrangler. Paste the generated `_worker.js` into Cloudflare Workers to use it.

> **Security notice**: The four credentials in `src/config.js` can be set in two ways: as literals, which makes them fixed credentials (they don't change on repeated packaging), or as `__SE_*__` placeholders, which are randomly generated on each build. **The current repository source has the credentials fixed as literals, so repeated packaging will not change the keys.** The bundled `_worker.js` and `build/credentials.json` in the public repository can be seen by anyone. **Before formal deployment, be sure to replace them with your own four credentials. Do not use the preset repository credentials directly.**
