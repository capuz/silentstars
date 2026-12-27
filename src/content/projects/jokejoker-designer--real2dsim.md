---
repo: "Jokejoker-designer/real2dsim"
name: "real2dsim"
description: "Simulate a legged robot on ground measured by lidar in real places, in your browser. MuJoCo, own URDF, own policy. Noncommercial."
readmeQualityOk: true
url: "https://github.com/Jokejoker-designer/real2dsim"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [53, 44]
topics: ["legged-robots", "lidar", "mujoco", "quadruped", "robotics", "simulation"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-25T01:52:53Z"
lastCommitAt: "2026-12-27T18:26:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 28
maintainers: ["Jokejoker-designer"]
openGraphImageUrl: "https://opengraph.githubassets.com/3d7873dfd5a0f2f90149fb180f59376ff4b7ef5ccbb1fed6a4527802e1e7746a/Jokejoker-designer/real2dsim"
---

# real2Dsim

Drive a walking or wheeled robot over ground that was measured in the real world, in your browser. Physics is MuJoCo running on your own computer. There is nothing to install, no account and no advertising.

[Try it live at real2dsim.com](https://real2dsim.com) · [Watch the 47 second film](https://github.com/Jokejoker-designer/real2dsim/blob/HEAD/site/media/real2dsim_en.mp4) · [Tiếng Việt](https://github.com/Jokejoker-designer/real2dsim/blob/HEAD/README.vi.md)

The page, the downloads and the MCP server speak English and Vietnamese. The page follows your browser, and a button in the top bar switches it.

The top bar also has three levels. Beginner shows the robot, the ground, the weather and one button. Intermediate adds controllers, sensors and the block diagram. Engineer shows every parameter, the code, the logs and the download. A level changes what you see. The physics and the results stay the same. `?level=3` in the address opens the engineer level.

## Run it

You need [Node.js](https://nodejs.org) 20 or newer. We test with 24.

```
git clone https://github.com/Jokejoker-designer/real2dsim
cd real2dsim
node server/dev.mjs
```
