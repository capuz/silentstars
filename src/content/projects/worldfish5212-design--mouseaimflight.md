---
repo: "worldfish5212-design/MouseAimFlight"
name: "MouseAimFlight"
description: "War Thunder style mouse aim flight controls for Nuclear Option (BepInEx 5 plugin) - beta"
readmeQualityOk: true
url: "https://github.com/worldfish5212-design/MouseAimFlight"
language: "C#"
languages: ["C#"]
languagePcts: [98]
topics: ["bepinex", "mod", "mouse-aim", "nuclear-option"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-11-27T22:29:08Z"
lastCommitAt: "2026-12-24T10:48:35Z"
lastReleaseAt: "2026-12-24T10:49:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 75
undervaluedScore: 24
maintainers: ["worldfish5212-design"]
openGraphImageUrl: "https://opengraph.githubassets.com/940a6eefb14921c9bb5bb649a7b36da3f8d93026dfc69611f231c57cc9c57ccf/worldfish5212-design/MouseAimFlight"
---

# Mouse Aim Flight — War Thunder style mouse aim for Nuclear Option

> **Beta.** This is a test release. Expect rough edges on aircraft that have not been tuned yet, and please report problems (see [Reporting problems](#reporting-problems)).
>
> 中文说明见 [README.zh-CN.md](https://github.com/worldfish5212-design/MouseAimFlight/blob/HEAD/README.zh-CN.md).

A [BepInEx 5](https://github.com/BepInEx/BepInEx) plugin for **Nuclear Option** that adds War Thunder style **mouse aim** flight controls: you point the camera with the mouse, and a "virtual instructor" flies the aircraft toward that direction.

The control law follows the method described in Gaijin's patent family *System and Method for Simulated Aircraft Control Through Desired Direction of Flight* (US8770979B2, US9011152B2, US9858830B2, EP2642467A1): the player only gives a *desired direction of flight*, and the instructor computes aileron, elevator and rudder inputs from a **predicted** attitude of the aircraft.
