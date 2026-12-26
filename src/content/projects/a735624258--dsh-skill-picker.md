---
repo: "a735624258/dsh-skill-picker"
name: "dsh-skill-picker"
description: "Skill picker for DSH: click a skill beside the input box to insert the official `/skill-name` gesture, which is sent with your message."
originalDescription: "DeepSeek Harness 技能选择器：在输入框旁点选技能，自动插入官方 /技能名 手势，随消息一起发送"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/a735624258/dsh-skill-picker"
homepage: "https://github.com/a735624258/dsh-skill-picker"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["dsh-plugin"]
stars: 46
forks: 7
openIssues: 1
closedIssues: 20
watchers: 0
contributors: 5
recentReleases: 2
createdAt: "2026-08-16T04:26:07Z"
lastCommitAt: "2026-12-26T10:28:03Z"
lastReleaseAt: "2026-10-01T19:00:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 45
maintainers: ["a735624258", "Sheldon-Bacchus", "Ztyss"]
openGraphImageUrl: "https://opengraph.githubassets.com/2be01baf358dcb268708afb3dec3488cbbaaf1318f4effdbaa5373f7a5ca5594/a735624258/dsh-skill-picker"
---

# dsh-skill-picker

**[Русский](https://github.com/a735624258/dsh-skill-picker/blob/HEAD/README.ru.md)** · **[Extension API](https://github.com/a735624258/dsh-skill-picker/blob/HEAD/docs/extensions.md)**

> **Adds a ⚡ button to the DSH input box. Click it to see every installed skill with its description, search, click once, and `/skill-name` goes into the send box. DSH then loads the skill and runs it.**

**English** — A skill picker for the DSH Web GUI. A ⚡ button in the composer lists every installed skill with its description; picking one inserts the official `/skill-name` gesture into your draft, so DSH loads that skill with your message.

| | |
|---|---|
| Current version | v0.6.0 |
| License | MIT |
| Platforms | DSH web / desktop (Electron) / mobile browser |
| Core | DSH `0.1.x`, `0.2.x`, and some `0.3.0` release candidates (see [4.4](#44-兼容性与注意事项)) |

---

## 1. Why this exists

DSH already recognizes the `/skill-name` gesture. Write `/ji-zhang 午饭 12 块` in a message and it automatically loads the bookkeeping skill to run it. The official setup only offers a `/` autocomplete, which depends on two things:
