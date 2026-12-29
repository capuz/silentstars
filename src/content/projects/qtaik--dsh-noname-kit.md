---
repo: "qtaik/dsh-noname-kit"
name: "dsh-noname-kit"
description: "Write Noname game code with AI: develop hero skills, cards, and custom gameplay. Works with DeepSeek Harness (DSH), with code validation, automatic backups before overwriting, and multiplayer support."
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
lastCommitAt: "2026-12-29T13:51:51Z"
lastReleaseAt: "2026-10-30T09:30:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 50
maintainers: ["qtaik", "ManBaOut-24-Prime"]
openGraphImageUrl: "https://opengraph.githubassets.com/f9310742dd17417d25c320746112e8c34c64a1b1145ac9b6f3bb171f8af2027e/qtaik/dsh-noname-kit"
---

# NONAME-KIT · AI Extension Development Plugin for Noname

NONAME-KIT is a Noname extension development plugin for DeepSeek Harness (DSH). It uses AI to help write code for hero skills, cards, and custom gameplay. After you submit a request, the AI checks key details and waits for you to confirm the plan before implementing it.

- Browse heroes by faction in the [Project Workbench](#项目工作台), and view the card catalog, skills, assets, and development tasks.
- Create heroes, cards, custom mechanics, and game modes in the same extension package, with support for [splitting code into files by module](#扩展包的文件结构).
- [Import from existing heroes](https://github.com/qtaik/dsh-noname-kit/blob/HEAD/docs/usage.md#从已有武将导入) to fill the form with a hero's data, skills, portraits, and voice lines from the base game or another extension, then create a new hero in your own package.
- Look up similar skills and engine interfaces in the local game source, and modify existing extensions while keeping their original structure.
- Check syntax and the scope of changes before writing, and automatically back up source files before overwriting them.
