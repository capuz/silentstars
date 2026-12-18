---
repo: "4869-yinxu/astrbot_plugin_gateway_universal"
name: "astrbot_plugin_gateway_universal"
description: "astrbot_plugin_clawdbot_bridge"
originalDescription: "astrbot_plugin_clawdbot_bridge"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/4869-yinxu/astrbot_plugin_gateway_universal"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 13
forks: 3
openIssues: 4
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-05T04:46:07Z"
lastCommitAt: "2026-12-18T09:56:40Z"
status: "thriving"
tags: []
healthScore: 70
undervaluedScore: 19
maintainers: ["4869-yinxu"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce0c95a774d37d70b487b81795b08767f8b1acabe8649480b5eb6dc48400be68/4869-yinxu/astrbot_plugin_gateway_universal"
---

# astrbot_plugin_gateway_universal

> **New architecture recommended: Lumina (direct replacement for AstrBot + gateway bridging multi-layer chain)**
>
> If in actual use you find the `QQ (OneBot) -> AstrBot -> bridge plugin -> OpenClaw / Hermes` chain too long, the configuration cumbersome, or easily affected by AstrBot version upgrades, I recommend migrating directly to my newly open-sourced all-in-one QQ Agent architecture **[Lumina](https://github.com/4869-yinxu/lumina)**:
> - Runs directly on top of OneBot 11 ([SnowLuma](https://github.com/4869-yinxu/SnowLuma)), eliminating the intermediate bridge forwarding layer;
> - Native ReAct multi-step tool-calling loop, with 198 built-in OneBot actions (risk-graded + `bge-m3` semantic on-demand mounting), natively supports MCP, Skills, and plugin extensions;
> - Includes multi-model hot switching with failover fallback, Agent scheduled tasks, knowledge-base long-term memory, persona profiles, and a Vue3 admin console, with one-command startup via Docker Compose.

AstrBot universal gateway bridge plugin (recommended single entry point).
