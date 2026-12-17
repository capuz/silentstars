---
repo: "scifx/arturo-blender"
name: "arturo-blender"
description: "Orchestrate Blender creative workflows with Arturo"
originalDescription: "用 Arturo 编排 Blender的创意工作流程"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/scifx/arturo-blender"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 88
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-02T02:29:26Z"
lastCommitAt: "2026-12-17T05:27:03Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 88
undervaluedScore: 17
maintainers: ["scifx"]
openGraphImageUrl: "https://opengraph.githubassets.com/5f4fd92a94f654fdfc11b23208da3035ecd83e0b79dde19ab811937c27a2a6d5/scifx/arturo-blender"
---

# arturo-blender · Orchestrating Blender with Arturo

Exposes Blender's commonly used internal Python interfaces (modeling, vertex/edge/face editing, modifiers, materials, animation control, rendering pipelines, event handles and triggers) as **words of standard Arturo**, so professionals can orchestrate workflows in something close to natural language and focus on the workflow itself rather than the code.

```arturo
创建圆柱 0.35 3.0 [0 0 1.5]
    | 细分曲面 2
    | 倒角 0.02 3
    | 上色 "#C0392B"
```

Reading: **create a cylinder with radius 0.35 and height 3, placed at [0 0 1.5]; then subdivide, bevel, and color it.**
One action per clause, read top to bottom; not a single bracket is superfluous.

```arturo
灯们: 找物体 "灯_*"
灯们 | 移动 [0 0 0.30]        ; lift the whole row together
     | 倒角 0.02 2            ; bevel the whole row together
     | 上色 "#F1C40F"         ; color the whole row together
```

The second example shows what really distinguishes this from ordinary scripting languages: **one object or a batch, both work**. `找物体` returns a batch, and every following word applies to all of them. It's one pipeline, with no `loop` needed.

---
