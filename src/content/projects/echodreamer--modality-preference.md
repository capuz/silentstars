---
repo: "EchoDreamer/Modality-Preference"
name: "Modality-Preference"
description: "The official repository of the ICML 2026 paper: Evaluating and Steering Modality Preferences in Multimodal Large Language Model"
readmeQualityOk: true
url: "https://github.com/EchoDreamer/Modality-Preference"
homepage: "https://arxiv.org/pdf/2505.20977?"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["modality", "preference"]
stars: 12
forks: 1
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-05-23T10:55:26Z"
lastCommitAt: "2026-12-29T17:50:19Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 36
maintainers: ["EchoDreamer"]
openGraphImageUrl: "https://opengraph.githubassets.com/e683dc0758d4a762c94e26b03a504e15abf88c73ebf3b04407224fbf0e2176f5/EchoDreamer/Modality-Preference"
---

# Evaluating and Steering Modality Preferences in Multimodal Large Language Model

## Project Overview
Multimodal large language models (MLLMs) have achieved remarkable performance on complex tasks with multimodal context. However, it is still understudied whether they exhibit modality preference when processing multimodal contexts. To study this question, we first build a $MC^2$ benchmark under controlled evidence conflict scenarios to systematically evaluate modality preference, which is the tendency to favor one modality over another when making decisions based on multimodal conflicting evidence. Our extensive evaluation reveals that all 18 tested MLLMs generally demonstrate clear modality bias, and modality preference can be influenced by external interventions. An in-depth analysis reveals that the preference direction can be captured within the latent representations of MLLMs. Built on this, we propose a probing and steering method based on representation engineering to explicitly control modality preference without additional fine-tuning or carefully crafted prompts.
