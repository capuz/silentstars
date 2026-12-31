---
repo: "2018liuzhiyuan/ReCAST-WAM"
name: "ReCAST-WAM"
description: "A plug-and-play data augmentation approach for World Action Models (WAMs) that improves visual generalization with negligible training overhead and zero inference cost."
readmeQualityOk: true
url: "https://github.com/2018liuzhiyuan/ReCAST-WAM"
language: "Python"
languages: ["Python"]
languagePcts: [96]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-31T07:42:58Z"
lastCommitAt: "2026-12-31T11:23:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 25
maintainers: ["2018liuzhiyuan", "27ccc"]
openGraphImageUrl: "https://opengraph.githubassets.com/059c41e67c12a7773aaa853ced33010630003fe22fedac12733462b49198f254/2018liuzhiyuan/ReCAST-WAM"
---

Zhihao Zhan<sup>1</sup>,
  Jianhao Lai<sup>1</sup>,

**ReCAST-WAM** is a plug-and-play data augmentation method for World-Action Models (WAMs). It mixes cross-scene observations *only* at the current timestep (`t = 0`) while keeping future video targets **donor-free** and action labels unchanged—requiring **zero extra parameters**, **no auxiliary losses**, and **zero inference overhead**.

Trained exclusively on clean demonstrations (50 RoboTwin 2.0 tasks, Clean-50), ReCAST-WAM improves randomized-scene success across three distinct WAM backbones:

| Backbone | Clean→Random (Base → ReCAST) | Gain | Highlights |
| :--- | :---: | :---: | :--- |
| **Fast-WAM** | `4.20%` → **`55.28%`** | **`+51.08%`** | Clean `79.84%` (+8.00%) |
| **OpenWAM-α** | `48.78%` → **`71.90%`** | **`+23.12%`** | Average `78.99%` (+10.38%) |
| **InternW0-Δ** | `72.50%` → **`80.88%`** | **`+8.38%`** | Clean `92.14%` · Avg `86.51%` |

---
