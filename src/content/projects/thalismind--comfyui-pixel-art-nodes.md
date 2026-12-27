---
repo: "thalismind/comfyui-pixel-art-nodes"
name: "comfyui-pixel-art-nodes"
description: "ComfyUI nodes for the Solstice 32 px pixel-art sprite model: sampler, tilesets, region grid, outpaint, blend, palettes."
readmeQualityOk: true
url: "https://github.com/thalismind/comfyui-pixel-art-nodes"
homepage: "https://huggingface.co/ThalisAI/solstice-80m-pixel-art"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["comfyui", "comfyui-nodes", "custom-nodes", "diffusion", "game-assets", "gamedev", "onnx", "palette", "pixel-art", "sprite-generation"]
stars: 26
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-12-03T17:38:51Z"
lastCommitAt: "2026-12-27T18:25:22Z"
lastReleaseAt: "2026-12-27T16:50:31Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 45
maintainers: ["thalismind"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1482476776/a934ad22-ed37-4cb6-9857-86604b3f76f0"
discussionCount: 0
---

# Pixel Art Nodes for ComfyUI

Generate native 32×32 transparent pixel-art sprites in ComfyUI with [Solstice 62M](https://huggingface.co/ThalisAI/solstice-62m-pixel-art) or [Nyx Image 36M](https://huggingface.co/Bhoidy/nyx-image-36m). No VAE or KSampler is needed. The pack downloads the models for you, loads LoRAs, draws 16-tile terrain sets and includes sprite cleanup nodes.

Solstice runs in 1 to 2 GB of GPU memory with a Solstice Prism text encoder, and its LoRAs can be trained on a 4 GB card ([4 GB cards](https://huggingface.co/ThalisAI/solstice-62m-pixel-art#4-gb-cards)).

## Install

- **ComfyUI Manager:** search for **Pixel Art Nodes** (publisher `thalisai`) and install it. The pack is listed in the [Comfy registry](https://registry.comfy.org) as `comfyui-pixel-art-nodes`.
- **comfy-cli:** run `comfy node install comfyui-pixel-art-nodes`.
- **By hand:** clone this repo into `ComfyUI/custom_nodes/comfyui-pixel-art-nodes`. Then, using **ComfyUI's Python**, run `python -m pip install -r requirements.txt`:
