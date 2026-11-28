---
repo: "Tendo33/MoodShakerFront"
name: "MoodShakerFront"
description: "A cocktail recommendation website"
originalDescription: "A cocktail recommendation website"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Tendo33/MoodShakerFront"
homepage: "https://moodshaker.de/cn"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["cocktail", "drinks"]
stars: 15
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-04-26T03:27:36Z"
lastCommitAt: "2026-11-28T12:11:50Z"
lastReleaseAt: "2026-02-25T09:07:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 64
maintainers: ["Tendo33", "dependabot[bot]", "imgbot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c7166b1e0b0135c80f6d93449ad9d99534d314c37ef815da27a0f2f000b9db4/Tendo33/MoodShakerFront"
---

# MoodShaker

**Answer four questions and get a drink for tonight.**

A bilingual (Chinese/English) AI bartender: it gives you a written recipe, a photo of the drink, and a takeaway menu card.

[快速开始](#快速开始) · [工作原理](#工作原理) · [接口](#接口) · [配置](#配置) · [部署](#部署)

---

## What is this

It's not a cocktail recipe search page, nor a chat box. You answer four questions:

| Question | Options |
| --- | --- |
| What's your mood tonight | `unwind` relaxed · `celebrate` celebrating · `blue` down · `romantic` romantic · `spark` excited · `reflect` quiet |
| How strong do you want it | `none` non-alcoholic · `light` · `medium` · `strong` |
| What base spirits do you have at home | `gin` · `vodka` · `rum` · `tequila` · `whiskey` · `brandy`, you can select none |
| Classic or creative | `classic` · `creative` |

The rest is up to the model: it writes a complete recipe (ingredients, amounts, steps, glass type), and after server-side validation passes, generates a photo. If you don't like it, shake another one; if you like it, post it to the public menu.
