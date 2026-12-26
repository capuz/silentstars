---
repo: "SyueFa/H.E.R.A."
name: "H.E.R.A."
description: "H.E.R.A. (Healing Evaluation and Recognition Architecture) — an on-device edge-AI system for offline wound assessment using YOLOv8 segmentation, HSV tissue analysis, and PUSH-based decision logic."
originalDescription: "H.E.R.A. (Healing Evaluation and Recognition Architecture) — an on-device edge-AI system for offline wound assessment using YOLOv8 segmentation, HSV tissue analysis, and PUSH-based decision logic."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/SyueFa/H.E.R.A."
language: "Dart"
languages: ["Dart"]
languagePcts: [68]
topics: ["android", "computer-vision", "coreml", "digital-health", "edge-ai", "healthcare-ai", "healthtech", "hsv-color-space", "image-segmentation", "medical-ai"]
stars: 16
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-22T09:22:22Z"
lastCommitAt: "2026-12-26T20:37:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 39
maintainers: ["SyueFa"]
openGraphImageUrl: "https://opengraph.githubassets.com/e98df831e8a756339fa146493d313712a8371b5f6ec651c70384355f03c920f7/SyueFa/H.E.R.A."
---

# H.E.R.A. — Healing Evaluation and Recognition Architecture

> Edge-computing intelligent wound care system: track the healing trajectory of acute trauma from a single photo.

**H.E.R.A.** (Healing Evaluation and Recognition Architecture) is an offline intelligent wound assessment system designed for edge devices, focusing on **acute trauma** (small household wounds such as abrasions, cuts, and burns). The app takes burst shots with the phone's flash to reduce the effect of ambient light, uses MobileSAM to outline the wound boundary, and compares the color against the user's own healthy skin. The status light is determined jointly by a symptom questionnaire and trends in area and color, and gives a recommendation as 🟢🟡🔴. All computation is done on the phone, and no photos are uploaded.

> **Scope and disclaimer**
> - This system focuses on acute trauma and **does not assess** chronic wounds such as diabetic foot ulcers or pressure ulcers.
> - It provides only auxiliary observation and reminders. It is **not a medical diagnosis** and does not replace the judgment of professional medical personnel.

---
