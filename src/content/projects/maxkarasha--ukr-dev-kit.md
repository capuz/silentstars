---
repo: "MaxKarasha/ukr-dev-kit"
name: "ukr-dev-kit"
description: "Ukrainian language for AI agents: voice-over (Gemini TTS / HolosTTS), proofreading of surzhyk and typography, localization, Ukrainian data. Claude Code plugin and Agent Skills."
originalDescription: "Українська мова для AI-агентів: озвучка (Gemini TTS / HolosTTS), вичитка суржику й типографіки, локалізація, українські дані. Плагін Claude Code і Agent Skills."
descriptionLang: "uk"
readmeQualityOk: true
url: "https://github.com/MaxKarasha/ukr-dev-kit"
homepage: "https://github.com/MaxKarasha/ukr-dev-kit#readme"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-skills", "claude-code", "claude-code-plugin", "gemini", "i18n", "l10n", "linter", "localization", "proofreading", "python"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-11-23T12:30:45Z"
lastCommitAt: "2026-12-17T11:28:14Z"
lastReleaseAt: "2026-11-27T16:20:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 76
undervaluedScore: 31
maintainers: ["MaxKarasha"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1468738065/c56f98ef-99e1-4e01-9710-4ccf27a485b2"
---

voice over, proofread, write without AI-style, localize and verify Ukrainian data.

---

## Why

AI agents write code brilliantly, but their Ukrainian is often “almost correct”:

- in UI text: the button “Відмінити” (Undo), “Настройки” (Settings), “Слідуючий крок” (Next step) and “прийміть участь” (take part);
- “5 файли” and “11 файл”, because pluralization is configured as for English;
- `ua.json` instead of `uk.json`, “Пpивiт” with Latin `p` and `i`, straight quotes and a hyphen instead of a dash;
- the texts are full of “варто зазначити” (it is worth noting), “відіграє ключову роль” (plays a key role) and “це не просто X — це Y” (it's not just X, it's Y), and emails still contain Markdown asterisks;
- RNOKPP, EDRPOU and IBAN are checked only by length, and the amount in words is written by hand;
- Ukrainian voice-over is done by third-party services or not done at all.
