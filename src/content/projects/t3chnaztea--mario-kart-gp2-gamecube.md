---
repo: "t3chnaztea/mario-kart-gp2-gamecube"
name: "mario-kart-gp2-gamecube"
description: "Mario Kart Arcade GP 2 ported to GameCube. Single-player works. Easy web patcher."
readmeQualityOk: true
url: "https://github.com/t3chnaztea/mario-kart-gp2-gamecube"
language: "Python"
languages: ["Python", "C"]
languagePcts: [67, 23]
topics: ["gamecube", "mario-kart", "port"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-06T05:44:05Z"
lastCommitAt: "2026-12-10T18:40:17Z"
lastReleaseAt: "2026-12-07T18:33:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 36
maintainers: ["t3chnaztea"]
openGraphImageUrl: "https://opengraph.githubassets.com/bcf436c451d149b9938f169d5b48ed0ac74cbb81721f1db5c38fb7cbc5bcf229/t3chnaztea/mario-kart-gp2-gamecube"
---

# Mario Kart Arcade GP 2 for GameCube

I've ported [Snatcher](https://github.com/t3chnaztea/snatcher-saturn) and
[Sonic CD](https://github.com/t3chnaztea/sonic-cd-saturn) to Sega Saturn.
GP2 is my first Nintendo game. I grew up loving Mario Kart, but I never really
got to experience GP in arcades. This is my chance.

The main board in the arcade cabinet is GameCube hardware. The game also
expects two extra boards for its arcade functions. I'm replacing those boards
in software on the GameCube's own CPU and patching the original executable to
call that code. The original game still does the racing.

I picked GP2 for the references. Nintendont has USA patches for this game,
OpenGP documents its USA symbols, and there's a matching Japanese decompilation.
Those projects give me board-protocol details and function names I can check
against the USA executable.

> **Note**
>
> I've tested a single-player race on my GameCube with an original wired controller. R works as the throttle.
