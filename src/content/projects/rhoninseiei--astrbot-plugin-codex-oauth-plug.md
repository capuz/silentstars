---
repo: "RhoninSeiei/astrbot_plugin_codex_oauth_plug"
name: "astrbot_plugin_codex_oauth_plug"
description: "Codex OAuth Provider plugin for AstrBot"
originalDescription: "AstrBot 的 Codex OAuth Provider 插件"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/RhoninSeiei/astrbot_plugin_codex_oauth_plug"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 10
forks: 3
openIssues: 0
closedIssues: 8
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-05-07T18:01:44Z"
lastCommitAt: "2026-12-19T13:37:25Z"
lastReleaseAt: "2026-12-19T16:50:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 67
maintainers: ["RhoninSeiei", "winslght", "Iking123"]
openGraphImageUrl: "https://opengraph.githubassets.com/359de3bc060c0e1f1fccc7bdbd143c06b9180ff14cf459771cee79370ab29a93/RhoninSeiei/astrbot_plugin_codex_oauth_plug"
---

# AstrBot Codex OAuth Plugin

Authorize with an OpenAI account to call Codex models in AstrBot. After you complete the binding once, you can add providers for multiple models. They share the authorization information saved by the plugin, so you don't need to enter an API Key for each one.

Supported features include chat, streaming replies, image understanding, tool calls, reasoning effort settings, and web search. The plugin also provides image generation, audio transcription, and realtime audio interfaces for other plugins to call.

**Quick start: install the plugin → complete account authorization → get and add models → select the session model.**

The screenshots come from an isolated demo instance running AstrBot 4.29.4 and this plugin v0.6.0, using blank credentials and sample configuration. The actual model list depends on your account permissions.

## 1. Install the plugin

On the plugin management page in AstrBot, install and enable the plugin using the repository address:

```text
https://github.com/RhoninSeiei/astrbot_plugin_codex_oauth_plug
```
