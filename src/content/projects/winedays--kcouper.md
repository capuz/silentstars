---
repo: "Winedays/KCouper"
name: "KCouper"
description: "KFC official website coupon collection"
originalDescription: "KFC 官網優惠券整理"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Winedays/KCouper"
homepage: "https://winedays.github.io/KCouper/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [78]
topics: ["kfc"]
stars: 120
forks: 8
openIssues: 1
closedIssues: 2
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2023-03-24T18:20:16Z"
lastCommitAt: "2026-12-08T18:00:46Z"
lastReleaseAt: "2026-04-12T18:35:51Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 93
undervaluedScore: 45
maintainers: ["Winedays", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0ff5557a7ed029d36986a7a3f0e31bd40415163c4e6e29ed2d3672c2d68909bf/Winedays/KCouper"
---

# KCouper

KCouper is an automatically updated coupon aggregation website for KFC Taiwan's official site. It fetches currently available coupons from the official website API every day, and provides search, filtering, sorting, and comparison interfaces.

- **Live site**: https://winedays.github.io/KCouper/
- **Changelog**: [CHANGELOG.md](https://github.com/Winedays/KCouper/blob/HEAD/CHANGELOG.md)

## Key Features

- **Search and item filtering**: Supports searching by coupon code, coupon name, or item keyword. Item filtering uses a three-state toggle of "unselected → include → exclude" and lets you set a minimum required quantity. Quantities in meal names are parsed automatically, such as “2塊咔啦脆雞” (2 pieces of Crispy Chicken), “2入原味蛋撻” (2 original egg tarts), and “上校雞塊4塊” (4 Colonel's chicken nuggets). You can also enable "Search flavors" to extend the search to meal replacement options.
- **Time slot and pickup method filtering**: Supports filtering and labeling by service time slot (breakfast 08:00–10:30, lunch 10:30–17:00, dinner 17:00–23:00; the default slot is applied automatically based on the current time when the page opens) and by pickup method (delivery / self-pickup).
