---
repo: "Liquid4All/liquid-finetune"
name: "liquid-finetune"
description: "A full model customization repo for Liquid Foundation Models"
readmeQualityOk: true
url: "https://github.com/Liquid4All/liquid-finetune"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 257
forks: 49
openIssues: 1
closedIssues: 1
watchers: 2
contributors: 13
recentReleases: 0
createdAt: "2025-07-28T18:16:46Z"
lastCommitAt: "2026-12-17T05:31:52Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 34
maintainers: ["alay2shah", "zwischenraum", "rouzbeh-at78"]
openGraphImageUrl: "https://opengraph.githubassets.com/24dc153d45535c53861bf3bf9df9a4308dfa6c752fc09d7b614e6adde551e426/Liquid4All/liquid-finetune"
---

<img
    src="https://raw.githubusercontent.com/Liquid4All/liquid-finetune/HEAD/banner.png"
    alt="liquid-finetune"
    style="width: 100%; max-width: 100%; height: auto; display: inline-block; margin-bottom: 0.5em; margin-top: 0.5em;"
  />

Liquid Finetune is a minimal fine-tuning repo for Liquid Foundation Models. It handles dataset
formatting, validation, distributed orchestration, checkpointing, and export
for local GPU nodes, SLURM clusters, Modal, and Kubernetes/KubeRay.

LFM3 text and vision-language checkpoints require the locked Transformers 5.21
stack. LFM3-VL uses dynamic-resolution image processing: `max_image_tokens`
sets the image budget, while `max_length` is enforced after multimodal token
expansion without truncating image-placeholder spans. VLM SFT uses the
checkpoint chat template's native assistant mask and never trains on image,
video, or padding tokens.
