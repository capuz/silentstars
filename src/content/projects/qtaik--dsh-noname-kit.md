---
repo: "qtaik/dsh-noname-kit"
name: "dsh-noname-kit"
description: "AI-assisted writing of 无名杀 code for developing character skills, cards, and custom gameplay. Built for DeepSeek Harness (DSH), with code validation, automatic backup before overwriting, and online multiplayer support."
originalDescription: "用 AI 写无名杀代码，开发武将技能、卡牌和自定义玩法。适用于 DeepSeek Harness（DSH），支持代码校验、覆盖前自动备份和联机。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/qtaik/dsh-noname-kit"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
topics: ["deepseek-harness", "dsh-plugin", "game-modding", "noname", "sanguosha"]
stars: 23
forks: 2
openIssues: 1
closedIssues: 15
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-13T17:21:40Z"
lastCommitAt: "2026-12-27T07:46:12Z"
lastReleaseAt: "2026-10-30T09:30:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 50
maintainers: ["qtaik", "ManBaOut-24-Prime"]
openGraphImageUrl: "https://opengraph.githubassets.com/f9310742dd17417d25c320746112e8c34c64a1b1145ac9b6f3bb171f8af2027e/qtaik/dsh-noname-kit"
---

# NONAME-KIT · AI Extension Development Plugin for 无名杀

NONAME-KIT is an extension development plugin for 无名杀 in DeepSeek Harness (DSH). It uses AI to help write character skill, card, and custom gameplay code. After you submit a request, the AI checks key details and waits for you to confirm the plan before starting implementation.

- Browse characters by faction in the [Project Workbench](#项目工作台), and view the card catalog, skills, assets, and development tasks.
- Build characters, cards, custom mechanics, and game modes in the same extension package, with [per-module file splitting](#扩展包的文件结构).
- [Import from existing characters](https://github.com/qtaik/dsh-noname-kit/blob/HEAD/docs/usage.md#从已有武将导入) to fill the form with character data, skills, portraits, and voice lines from the base game or other extensions, then create new characters in your own package.
- Look up similar skills and engine interfaces in the local game source, and modify existing extensions while keeping their original structure.
- Check syntax and change scope before writing, and automatically back up source files before overwriting them.
