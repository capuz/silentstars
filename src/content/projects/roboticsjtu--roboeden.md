---
repo: "RoboticSJTU/RoboEden"
name: "RoboEden"
description: "RoboEden: Learning Reusable Robot Skills from Scene Observations through Self-Tasked Practice"
readmeQualityOk: true
url: "https://github.com/RoboticSJTU/RoboEden"
homepage: "https://www.ropl.ai/RoboEden/"
language: "C++"
languages: ["C++"]
languagePcts: [88]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-12-05T04:44:32Z"
lastCommitAt: "2026-12-14T09:51:19Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 78
undervaluedScore: 23
maintainers: ["Applesoups", "cjt0313"]
openGraphImageUrl: "https://opengraph.githubassets.com/71a32d21aee8a8c66ee9595f3c996acef07b7cc22de567d73c0a12029fa4560b/RoboticSJTU/RoboEden"
---

# RoboEden

**Learning Reusable Robot Skills from Scene Observations through Self-Tasked Practice**

[Project Website](https://www.ropl.ai/RoboEden/) &nbsp;&middot;&nbsp;
[Paper (arXiv)](https://arxiv.org/pdf/2612.08837) &nbsp;&middot;&nbsp;
[Reproduction](https://github.com/RoboticSJTU/RoboEden/blob/HEAD/stages/evaluation/README.md) &nbsp;&middot;&nbsp;
[Architecture](https://github.com/RoboticSJTU/RoboEden/blob/HEAD/docs/architecture.md) &nbsp;&middot;&nbsp;
[Installation](https://github.com/RoboticSJTU/RoboEden/blob/HEAD/docs/installation.md) &nbsp;&middot;&nbsp;
[Citation](#citation)

---

**RoboEden** observes a target scene once through passive RGB-D cameras, reconstructs a manipulable digital twin, proposes and minimizes a task graph, and practices skills offline in simulation to build a reusable **Skill & Experience Pack**. At deployment time, the robot plans zero-shot from live public camera observations in the original scene.

This release provides four simulated scenes, 20 task instructions, four learned packs and one online starter. Run either method through the CLI or **RoboEden Studio**.
