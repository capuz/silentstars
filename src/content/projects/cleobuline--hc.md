---
repo: "cleobuline/hc"
name: "hc"
description: "A HyperCard clone for modern macOS — opens the original stacks and runs their scripts"
readmeQualityOk: true
url: "https://github.com/cleobuline/hc"
homepage: "https://hc.labynet.fr"
language: "C"
languages: ["C"]
languagePcts: [81]
topics: ["authoring-tool", "game-development", "programming"]
stars: 26
forks: 3
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-07-25T15:16:00Z"
lastCommitAt: "2026-12-05T12:01:17Z"
lastReleaseAt: "2026-09-02T21:51:54Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 33
maintainers: ["claude", "cleobuline", "newcoffee0931"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1312083103/1be571b9-2d12-4f48-a4e7-ded9f2ca22a6"
fundingLinks: ["CUSTOM:https://www.paypal.com/ncp/payment/V7F3MJJ2NRZ6L"]
discussionCount: 7
---

# HC

*[English version](https://github.com/cleobuline/hc/blob/HEAD/README.en.md)*

**HC est HyperCard pour le Mac d'aujourd'hui.**

- **Compatible HyperTalk.** HC ouvre les piles HyperCard d'origine (le format
  binaire d'Apple, 1987–1998) et fait tourner leurs scripts **tels quels**,
  sans conversion ni réécriture. Sur un corpus de piles réelles, dont deux
  d'Apple, 99,7 % des scripts sont acceptés. Les écarts connus sont listés
  dans les [notes de version](https://github.com/cleobuline/hc/blob/HEAD/docs/releases/).
- **Un sur-ensemble d'HyperCard, en couleur.** Tout ce qu'HyperCard sait
  faire, et la couleur en plus : peinture, icônes, et objets (`backColor`,
  `foreColor`, `textColor`).
- **Des XCMD et des XFCN, enfermés.** Comme sous HyperCard, une pile
  s'étend par des commandes et des fonctions écrites en C ; HC les compile
  en WebAssembly, et elles tournent sans pouvoir toucher au Mac. Du
  compilateur à un premier « Hello world » : [`xcmd/MANUEL.md`](https://github.com/cleobuline/hc/blob/HEAD/xcmd/MANUEL.md).

Application macOS native, binaire universel, macOS 10.13 et plus.

https://github.com/user-attachments/assets/3f2150d7-665b-4b79-8978-b6f2b3017958
