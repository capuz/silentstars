---
repo: "wooyeolbaek/attention-map-diffusers"
name: "attention-map-diffusers"
description: "attention map tools for huggingface/diffusers"
readmeQualityOk: true
url: "https://github.com/wooyeolbaek/attention-map-diffusers"
homepage: "https://huggingface.co/spaces/We-Want-GPU/diffusers-cross-attention-map-SDXL-t2i"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["attention-map", "cross-attention", "diffusers", "visualization", "huggingface", "cross-attention-map", "cross-attention-diffusers", "stable-diffusion", "text-to-image"]
stars: 413
forks: 27
openIssues: 20
closedIssues: 8
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2023-12-02T14:20:51Z"
lastCommitAt: "2026-12-14T10:04:57Z"
lastReleaseAt: "2026-08-07T10:56:17Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 61
undervaluedScore: 16
maintainers: ["wooyeolbaek"]
openGraphImageUrl: "https://opengraph.githubassets.com/e1828d088167bfb8845fba620006bacad97f3c5dfee53f053fd4b3e772aa23a4/wooyeolbaek/attention-map-diffusers"
---

# attention-map-diffusers

Relation-aware attention capture and visualization for Hugging Face Diffusers
image and video pipelines.

## Visualization

### Image · FLUX.2 Klein

Prompt: *Editorial wildlife photograph of a red fox wearing round glasses
beside a glowing blue lantern in a snowy pine forest at dusk.*

| text→text | text→image · `lantern` |
| :---: | :---: |
| <img src="https://raw.githubusercontent.com/wooyeolbaek/attention-map-diffusers/HEAD/assets/examples/flux2-klein-text-text.png" alt="Token-to-token matrix" width="360"> | <img src="https://raw.githubusercontent.com/wooyeolbaek/attention-map-diffusers/HEAD/assets/examples/flux2-klein-text-image-lantern.png" alt="Text-to-image attention" width="360"> |
| **image→text · `lantern`** | **image→image · center patch** |
| <img src="https://raw.githubusercontent.com/wooyeolbaek/attention-map-diffusers/HEAD/assets/examples/flux2-klein-image-text-lantern.png" alt="Image-to-text attention" width="360"> | <img src="https://raw.githubusercontent.com/wooyeolbaek/attention-map-diffusers/HEAD/assets/examples/flux2-klein-image-image-center.png" alt="Image-to-image attention" width="360"> |
