---
repo: "XCode-NLP/KodaSkills"
name: "KodaSkills"
description: "Skills for KodaCode"
originalDescription: "Навыки для KodaCode"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/XCode-NLP/KodaSkills"
homepage: "https://kodacode.ru"
language: "Python"
languages: ["Python", "PowerShell"]
languagePcts: [56, 36]
topics: ["agent-skills", "ai-agent", "kodacode", "skills"]
stars: 29
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-17T10:56:45Z"
lastCommitAt: "2026-12-22T10:39:02Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 65
undervaluedScore: 42
maintainers: ["anthonyaxenov", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b7010333ac3504b375af5f2c4724c98e3d8fc2f58026f8568ebae16efed715e/XCode-NLP/KodaSkills"
---

# Агентские навыки Koda

Коллекция навыков (skills) для AI-ассистента Koda.

* Официальный сайт: <https://kodacode.ru>
* Скачать Koda: <https://download.kodacode.ru>
* Сообщество в Telegram: [@kodacommunity](https://t.me/kodacommunity)

## Введение

**Навыки** — это переиспользуемые наборы инструкций для агента, которые помогает сфокусироваться на конкретных знаниях и задачах.
Когда задача соответствует описанию навыка, модель вызывает соответствующий инструмент и загружает полные инструкции.
В запросах к моделям также можно явно указывать требования запуска нужного навыка.

## Установка <a id="install"></a>

### С помощью агента <a id="install-with-agent"></a>

Дайте агенту задачу:

```
Сохрани файл https://raw.githubusercontent.com/XCode-NLP/KodaSkills/main/skills/koda-learn/SKILL.md в директорию `.koda/skills/koda-learn/` без изменений. По умолчанию следует установить в корень текущего проекта, но если есть доступ к домашней директории пользователя, навык должен располагаться там.
```

[Активируйте](#activation) навык, чтобы модель узнала о нём в вашей сессии.
