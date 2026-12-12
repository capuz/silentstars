---
repo: "InariNGT-Ofiicial/Live2D-AutoRig"
name: "Live2D-AutoRig"
description: "Live2D auto-modeling · A multimodal LLM plans layer splitting, rigging, and meshes per character and motion; Nano Banana 3 splits parts; PSD2Live exports the runtime package"
originalDescription: "Live2D 自动建模 · 多模态 LLM 按角色和动作规划拆层、绑骨与网格，Nano Banana 3 分件，PSD2Live 导出运行包"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/InariNGT-Ofiicial/Live2D-AutoRig"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 15
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-12-10T19:23:32Z"
lastCommitAt: "2026-12-12T18:42:37Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 20
maintainers: ["InariNGT-Ofiicial"]
openGraphImageUrl: "https://opengraph.githubassets.com/88d5ad7c2bb779d3e914edc18b574214461c24f6870eb41eb3040ac237669c80/InariNGT-Ofiicial/Live2D-AutoRig"
---

# Live2D AutoRig

Given a costume reference image and the motions you want the character to perform, a multimodal LLM looks at the image and plans layer splitting, attachments, meshes, and sway. `autorig.py` follows the plan to call Nano Banana 3 for part splitting, assembles a PSD, and then binds it with PSD2Live and exports the runtime package. **Each character is planned separately, and the number of layers is determined by the artwork and the motion requirements.** If you already have a plan, parts, or a layered PSD, you can resume from the corresponding step.

[Modeling walkthrough](https://github.com/InariNGT-Ofiicial/Live2D-AutoRig/blob/HEAD/docs/walkthrough.md) · [Bundled Skill](#使用随仓-skill) · [Layer splitting from a costume reference](#从定妆图开始) · [Setting up the environment](#准备环境) · [Choosing inputs](#选择输入) · [Demo character](#演示角色的自动建模过程) · [Choosing head motions](#选择头部动作) · [Four stress tests and tuning](https://github.com/InariNGT-Ofiicial/Live2D-AutoRig/blob/HEAD/docs/research.md) · [Reproducing tests](#验证)
