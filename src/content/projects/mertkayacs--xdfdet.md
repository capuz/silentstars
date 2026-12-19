---
repo: "mertkayacs/xdfdet"
name: "xdfdet"
description: "Deepfake video detection with eight EfficientNet-B4 checkpoints, Grad-CAM heatmaps and facial-region analysis."
readmeQualityOk: true
url: "https://github.com/mertkayacs/xdfdet"
homepage: "https://xdfdet.mertkayacs.com"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["deepfake-detection", "efficientnet", "explainable-ai", "faceforensics", "grad-cam", "keras", "tensorflow", "computer-vision", "data-augmentation", "python"]
stars: 13
forks: 11
openIssues: 3
closedIssues: 12
watchers: 0
contributors: 9
recentReleases: 3
createdAt: "2026-04-08T14:41:47Z"
lastCommitAt: "2026-12-19T16:46:39Z"
lastReleaseAt: "2026-12-19T14:50:30Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "funded", "fork_magnet"]
healthScore: 86
undervaluedScore: 76
maintainers: ["mertkayacs", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1205005190/801843f6-75d1-4008-84a8-ba7d7a6b73de"
fundingLinks: ["CUSTOM:https://eschatialabs.com/#sponsors"]
discussionCount: 4
---

Open-source deepfake video detection with Grad-CAM explanations.<br>

xdfdet is an open-source toolkit for explainable deepfake video detection. It scores a face video as real or manipulated with one of eight EfficientNet-B4 models trained on FaceForensics++, and saves a Grad-CAM heatmap with the activation measured in eight facial regions. The code accompanies Mert Kaya's MSc thesis at TED University and the IEEE UBMK 2026 paper he wrote with Venera Adanova, which compare nine training setups of data augmentation and cutout on accuracy, calibration and attention. A command line covers prediction, face cropping, training, evaluation and region analysis, and the weights download from Hugging Face on first use.

---

> Want to support us? For sponsorship inquiries: **[founders@eschatialabs.com](mailto:founders@eschatialabs.com?subject=Sponsorship%20inquiry%3A%20xdfdet)**. We also accept GPU sponsorships.

## Why xdfdet

In high-stakes settings, a detector's verdict helps only when someone can check it.
