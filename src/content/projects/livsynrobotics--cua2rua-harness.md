---
repo: "LivsynRobotics/CUA2RUA-Harness"
name: "CUA2RUA-Harness"
description: "C2R Harness: From Skydive to Skyline"
readmeQualityOk: true
url: "https://github.com/LivsynRobotics/CUA2RUA-Harness"
language: "Swift"
languages: ["Swift", "Python"]
languagePcts: [28, 28]
stars: 21
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 6
recentReleases: 1
createdAt: "2026-12-16T05:56:30Z"
lastCommitAt: "2026-12-18T06:18:27Z"
lastReleaseAt: "2026-12-18T02:24:02Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 79
undervaluedScore: 20
maintainers: ["luqi-glory", "wangwenqingqq", "YiranZhu06"]
openGraphImageUrl: "https://opengraph.githubassets.com/c96de552ec518508ef1efe847372ab226214cc363238e40da96217485e37e50f/LivsynRobotics/CUA2RUA-Harness"
discussionCount: 0
---

A Computer Use Agent operates a robot through the same controls a human sees.

[Skydive](https://openai.com/index/meet-skydive/) shows how people can guide an agent by voice as it works across apps. [Gemini Robotics 2](https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/) explores how skills can transfer between robots with different bodies. For us, these two fields meet at the robot operator’s console. **If an agent can learn to use new software, could it also learn to operate different robots through the interfaces people already use?**

That’s why we’re exploring a **general-purpose CUA2RUA framework** at Livsyn. We want advances in how agents interpret a scene, plan actions and correct mistakes to carry over from one robot to the next. Each arm may need its own definition of **Right**, but the same approach to judging whether a screwdriver lines up with its holder could work across many arms.

Our first experiments used a real robot arm to put away a screwdriver and pick up a bottle. Here we share what we’ve learned, what we’ve built so far and the questions that remain open.
