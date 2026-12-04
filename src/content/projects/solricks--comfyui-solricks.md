---
repo: "SOLRICKS/comfyui-solricks"
name: "comfyui-solricks"
description: "Open-source ComfyUI optimization tools by SOLRICKS, an Istanbul-based AI production and technology company."
readmeQualityOk: true
url: "https://github.com/SOLRICKS/comfyui-solricks"
homepage: "https://solricks.com/en"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["anti-aliasing", "comfyui-custom-node", "pytorch", "video-enhancement", "deep-learning", "computer-vision", "video-processing", "dlaa", "neural-networks", "minimax-h3"]
stars: 14
forks: 13
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-04-06T21:52:17Z"
lastCommitAt: "2026-12-04T19:54:45Z"
lastReleaseAt: "2026-12-02T11:57:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 69
undervaluedScore: 57
maintainers: ["SOLRICKS"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1203255395/8f7515e0-7ecf-4318-b62f-58982f100851"
---

# SOLRICKS — ComfyUI Video & Optimization Tools

> Available in **ComfyUI Manager**. Search for **SOLRICKS**.

Anti-aliasing, detail refinement, cinematic effects, MiniMax H3 upscaling, GPU attention optimization, and multilingual prompt filtering for ComfyUI image and video workflows.

---

> **Important**
>
> **Disclaimer**
> The anti-aliasing nodes implement temporal and spatial anti-aliasing techniques in PyTorch for ComfyUI video post-processing. They do not use NVIDIA's proprietary DLAA/DLSS SDKs or binaries.

---

## MiniMax H3 Upscaler

Upscale an existing H3 video with a learned latent upscaler, then refine detail with an H3 LoRA. The node uses ComfyUI's built-in model implementations and returns **images** and **audio**.

### Comparison

*AI-generated source and upscaled output. Both clips: 243 frames, 24 FPS, 10.125 seconds. Web previews are compressed for GitHub playback. The links above open the full-quality MP4 files on Hugging Face.*

### Models on Hugging Face

Download the models and example workflows from the [Visual AI Models & Tools](https://huggingface.co/collections/SOLRICKS/visual-ai-models-and-tools) collection.
