---
repo: "Battam1111/AccuracyParadox-RLHF"
name: "AccuracyParadox-RLHF"
description: "[EMNLP 2024 Main] Official implementation of the paper \"The Accuracy Paradox in RLHF: When Better Reward Models Don't Yield Better Language Models\"."
readmeQualityOk: true
url: "https://github.com/Battam1111/AccuracyParadox-RLHF"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-10-02T14:46:00Z"
lastCommitAt: "2026-12-27T15:24:39Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 32
maintainers: ["Battam1111"]
openGraphImageUrl: "https://opengraph.githubassets.com/64a9e4756556ed829c6f46212874052478dbe81cba4905ab4ccb1b4ceac1eea8/Battam1111/AccuracyParadox-RLHF"
---

# The Accuracy Paradox in RLHF: When Better Reward Models Don't Yield Better Language Models

📰 [Paper](https://arxiv.org/abs/2410.06554)

## 1. Introduction
Reinforcement Learning from Human Feedback (RLHF) significantly improves language models by aligning their outputs with human preferences. Traditionally, stronger reward models—those with higher accuracy—are expected to enhance language model performance. However, our research presents a counterintuitive finding: **language models guided by moderately accurate reward models often outperform those trained with highly accurate ones**. 

This study focuses on relevance, factuality, and completeness tasks using the **QA-FEEDBACK** dataset and reward models based on **Longformer**. Through extensive experimentation, we show that overly accurate reward models can lead to **overfitting** or poor generalization, while moderate accuracy yields better performance. This raises critical questions about how to balance reward model accuracy to optimize language model outputs in RLHF.
