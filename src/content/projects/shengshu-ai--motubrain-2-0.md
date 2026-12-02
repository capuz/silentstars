---
repo: "shengshu-ai/Motubrain-2.0"
name: "Motubrain-2.0"
description: "Motubrain 2.0: An Agentic World Action Model with Aligned and Scaled Data"
readmeQualityOk: true
url: "https://github.com/shengshu-ai/Motubrain-2.0"
homepage: "https://www.motubrain.com/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 24
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-01T14:25:03Z"
lastCommitAt: "2026-12-02T09:27:19Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 13
maintainers: ["yue-gang"]
openGraphImageUrl: "https://opengraph.githubassets.com/34917904f2085b68a20de3448247f138f9dced5c0f4a5ad93609980b2667d4b1/shengshu-ai/Motubrain-2.0"
---

## Overview

Motubrain 2.0 is a **20-billion-parameter world–action model (WAM)** for language-guided robot manipulation.

- **Architecture.** The model jointly predicts future camera views and robot actions. Action tokens attend to video, language, and selected geometry features. The video–language stream evolves independently of the action tokens, and the robot can act without decoding the predicted frames.
- **Data scale.** Roughly **500,000 hours of embodied data** bring together first-person human video, handheld gripper demonstrations, and robot teleoperation. The report separately estimates **2 million hours** of base-model training data, including internet video.
- **Agentic control.** Motubrain-Harness uses the WAM as a manipulation skill, chooses tools for other steps, and checks the outcome through the cameras. Robot execution traces guide revisions to shared tools and instructions while the model weights stay fixed.
