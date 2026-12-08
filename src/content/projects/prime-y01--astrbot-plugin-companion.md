---
repo: "Prime-Y01/AstrBot_plugin_companion"
name: "AstrBot_plugin_companion"
description: "A state system that lets an AI companion \"live her own life\": she has her own today, remembers things, gets angry and can be calmed down again. The plugin version works out of the box."
originalDescription: "一套让 AI 伴偶“自己过日子”的状态系统：她有自己的今天、记得住事、会生气也能被哄好。插件版开箱可用。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Prime-Y01/AstrBot_plugin_companion"
language: "Python"
languages: ["Python"]
languagePcts: [70]
topics: ["ai-companion", "astrbot", "astrbot-plugin", "llm", "python", "state-machine"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-11-08T03:30:56Z"
lastCommitAt: "2026-12-08T13:41:41Z"
lastReleaseAt: "2026-12-08T13:46:11Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 68
undervaluedScore: 19
maintainers: ["Prime-Y01"]
openGraphImageUrl: "https://opengraph.githubassets.com/c3cff4e9730f2c670729bb424101b2929202f983d1b0c0c13816a784b957cf0a/Prime-Y01/AstrBot_plugin_companion"
---

# 予其真实 · AstrBot Plugin

**v0.7.0** · 2026-12-08

A standalone "予其真实" panel, plus a lightweight state engine. After installing into AstrBot:

- Top right "记忆" (Memory) shows a 3D star map;
- Four real-time state blocks: "此刻 / 情绪 / 今天 / 成长" (Now / Mood / Today / Growth);
- The "命令" (Commands) drawer sends 7 whitelisted commands: 睡觉 / 起床 / 吃饭 / 出门 / 喝水 / 夸一句 / 安静 (sleep / wake up / eat / go out / drink water / give a compliment / be quiet);
- Memory details expand immediately, showing `#id`; supports previous/next, arrow keys, hover tooltips, and highlighting selected items on the small star map;
- The heartbeat advances the daily schedule every minute and consumes commands;
- **Private messages from the owner** update the character's activities, mood, today, emotions, and memories (can be turned off);
- The panel is a separate process; if it crashes, the bot is unaffected.

> This is an installable **generic edition**, not a direct package of any particular person's private memories, persona, or chat logs. The sample data is fictional; chat writes are only stored in your own plugin data directory.
