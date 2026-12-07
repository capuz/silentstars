---
repo: "Longxiangjunlin/dsh-endfield-theme"
name: "dsh-endfield-theme"
description: "Arknights: Endfield theme for the DeepSeek Harness Web GUI — charcoal + hazard-yellow industrial HUD, first-paint boot splash, conversation backdrop."
originalDescription: "Arknights: Endfield theme for the DeepSeek Harness Web GUI — charcoal + hazard-yellow industrial HUD, first-paint boot splash, conversation backdrop."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Longxiangjunlin/dsh-endfield-theme"
language: "JavaScript"
languages: ["JavaScript", "CSS"]
languagePcts: [59, 40]
topics: ["dsh-plugin"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-30T11:46:34Z"
lastCommitAt: "2026-12-07T10:32:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 37
maintainers: ["Longxiangjunlin"]
openGraphImageUrl: "https://opengraph.githubassets.com/881f0543afd002cc37c1684c8a40b4e52182593b8c365764ec4d108d7db3cb77/Longxiangjunlin/dsh-endfield-theme"
---

# Endfield Theme for DeepSeek Harness

A DSH client theme in the style of *Arknights: Endfield*: a charcoal + hazard-yellow industrial HUD, a boot splash animation, an optional conversation-area backdrop, and a sidebar readout that draws the account balance as “power reserve.” All settings are grouped in one tab of their own.

```
npm package name  dsh-endfield-theme
repository        github.com/Longxiangjunlin/dsh-endfield-theme
```

## What it does

- **Boot splash**: plays once on each load, about 2.9 seconds. The grid and tape light up first, the emblem unfolds with a horizontal wipe, and the BOOT progress bar advances in sync with the percentage readout. `FACTORY OS` and the station name are printed in the lower right, then the whole screen collapses. There are two optional splash sounds: the in-game system announcement, or a single 1.5-second “Arknights” chime.
- **Conversation backdrop**: four built-in options (charcoal original art / snowfield / contour lines / solid color), or you can supply your own image.
