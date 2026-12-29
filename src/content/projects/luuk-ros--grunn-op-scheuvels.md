---
repo: "Luuk-Ros/grunn-op-scheuvels"
name: "grunn-op-scheuvels"
description: "Skate the frozen canals of Groningen in your browser ⛸️ Built by humans and AI."
readmeQualityOk: true
url: "https://github.com/Luuk-Ros/grunn-op-scheuvels"
homepage: "https://scheuvels.grunn.cc/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["3d", "browser-game", "ice-skating", "netherlands", "threejs", "typescript", "webgl"]
stars: 12
forks: 3
openIssues: 19
closedIssues: 7
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2026-12-27T21:16:46Z"
lastCommitAt: "2026-12-29T13:42:23Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 85
undervaluedScore: 44
maintainers: ["Luuk-Ros", "claude", "saviodeaguiar"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1514277683/9b73c392-2062-455d-bcf2-0e646ef60ca0"
discussionCount: 0
---

# Grunn op scheuvels

> 🇳🇱 Moi! Liever Nederlands? Lees de [Nederlandse versie](https://github.com/Luuk-Ros/grunn-op-scheuvels/blob/HEAD/README.nl.md). Issues en pull requests mogen ook gewoon in het Nederlands.

**Skate across the frozen canals of Groningen and walk through the snow in the city centre. A 3D game in your browser.**

### ▶ [Play it: scheuvels.grunn.cc](https://scheuvels.grunn.cc)

The city is built from Dutch open map data, with landmarks and bridges recreated by hand in code: the Martinitoren,
the Forum, Der Aa-kerk, the Grote Markt and more. Three.js, TypeScript and Vite. Desktop and phone, Dutch and English.
(*Scheuvels* is the Gronings word for skates.)

**A project by people and AI together.** Much of the game was written with Claude, directed by its maker. That is also
how we hope it grows: you bring the idea, the photos of your street and a
critical eye, your AI assistant helps you build it. No coding experience? Give it a try.

## Run it yourself
Needs Node 22 or newer.

```sh
cd game
npm ci
npm run bake    # builds public/world/ from ../data/out
npm run dev     # http://localhost:5173
```
