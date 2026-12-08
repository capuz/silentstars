---
repo: "omdsh-dev/dsh-minigames"
name: "dsh-minigames"
description: "DSH mini-game panel: 258 offline mini-games (six categories plus a classic curated set), with original mechanics such as tower command, marshalling yard, blacksmith forging, and kite flying, a time-killer while waiting for model replies."
originalDescription: "DSH 小游戏面板：258 款离线小游戏（六类分类+经典策展），塔台指挥、调车场、打铁锻造、风筝等原创机制，等模型回复时的摸鱼神器。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/omdsh-dev/dsh-minigames"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [62, 38]
topics: ["dsh", "dsh-plugin", "canvas", "fun", "games", "offline"]
stars: 7
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-08-14T03:47:10Z"
lastCommitAt: "2026-12-08T18:01:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 37
maintainers: ["lhh010"]
openGraphImageUrl: "https://opengraph.githubassets.com/160b3e5595bdd039efddc7d140199015b16589ad93acc69d5a1d954a3fd6f630/omdsh-dev/dsh-minigames"
---

# dsh-minigames

**Simplified Chinese** | [English](https://github.com/omdsh-dev/dsh-minigames/blob/HEAD/README.en.md)

DSH Web UI floating mini-game window: a time-killer for waiting on model replies or while fixing bugs.

- **Collapsed state**: after the window is hidden, a round floating 🎮 button remains (default bottom-right corner). It can be **freely dragged** and remembers its position. Pressing and dragging (moving more than 5px) then releasing does not open the window; a **single click** reopens the panel.
- **Expanded state**: floating mini-game window. **Drag the title bar** to move it anywhere. When released near a screen edge, it automatically **snaps** (docks left/right or sticks to the top/bottom edge). Position, dock state, and width are persisted and restored after a refresh. Default width is min(50vw, 640px); drag the left edge to resize between 360px and 80vw. Games can be freely selected within the panel.
- **Games** (**103 in total**, all offline, zero resource files, drawn on Canvas):
  1. 🦖 **Dino Jump**: Chrome's classic dinosaur game (day/night, rainy weather);
  2. 🧱 **Tetris**: classic falling-block line clearing;
  3.
