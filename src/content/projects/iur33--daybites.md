---
repo: "iur33/daybites"
name: "daybites"
description: "食迹 DayBites · A meal-logging agent that supports text with images, voice, multi-turn corrections, and confirmed ledger entries. Next.js × FastAPI × SQLite"
originalDescription: "食迹 DayBites · 支持图文、语音、多轮修正与确认入账的饮食记录 Agent。Next.js × FastAPI × SQLite"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/iur33/daybites"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [55, 36]
topics: ["android", "fastapi", "food-diary", "llm-agent", "nextjs", "nutrition", "sqlite"]
stars: 68
forks: 7
openIssues: 2
closedIssues: 4
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-12-28T14:20:19Z"
lastCommitAt: "2026-12-31T11:22:21Z"
lastReleaseAt: "2026-12-28T15:13:46Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 73
undervaluedScore: 19
maintainers: ["iur33"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd9598701c4b58bb5d1ba47bfcfa97d75e8d7bd0a817a6b91bbc397601e5f4ac/iur33/daybites"
---

食迹 is an open-source Chinese food logging assistant. You can edit drafts in the chat box, check portion sizes and nutrition estimates, and confirm before posting to the ledger.

When self-hosting, the ledger is stored on your own server. [Check calories and log meals manually](https://github.com/iur33/daybites/blob/HEAD/docs/NUTRITION.md) requires no keys. After [configuring a model](#3-配置我的模型), you can log meals in everyday language. When the model supports image recognition, selecting a photo automatically uploads it and pre-fills the draft, with no need to click send. Adjust the portion, or add a note such as “only ate half the rice,” then review and confirm.

## Fix this meal in the input box

Try “lunch: bone-in roast chicken leg 180 g, rice 150 g.” Click **Check method** to choose skin-on or skinless, then subtract the bone and any leftovers. Click the dish name to edit the full-serving nutrition; changing the weight directly recalculates proportionally. When you send your next message, Shiji includes the latest draft. If things get messed up, click **Reset** to return to the result of the first parse.
