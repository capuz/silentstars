---
repo: "HardAndHeavy/comfyui-rocm-docker"
name: "comfyui-rocm-docker"
description: "ComfyUI on GPU AMD Radeon in Docker"
readmeQualityOk: true
url: "https://github.com/HardAndHeavy/comfyui-rocm-docker"
language: "Python"
languages: ["Python"]
languagePcts: [52]
stars: 35
forks: 3
openIssues: 0
closedIssues: 6
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2024-06-26T12:16:58Z"
lastCommitAt: "2026-12-01T09:04:44Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 94
undervaluedScore: 36
maintainers: ["HardAndHeavy"]
openGraphImageUrl: "https://opengraph.githubassets.com/5adb8de1b80b6531495e1c6cc21994d631b4c26ce28c7808eb714c02fe65a2af/HardAndHeavy/comfyui-rocm-docker"
---

# ComfyUI on AMD Radeon GPUs in Docker

[ComfyUI](https://github.com/comfyanonymous/ComfyUI) in a reproducible Docker
image for AMD Radeon GPUs, published as
[`hardandheavy/comfyui-rocm`](https://hub.docker.com/r/hardandheavy/comfyui-rocm).

Custom nodes and their Python dependencies installed from ComfyUI Manager
survive a restart. Models, outputs, custom nodes, and the overlay Python
environment all live together in one persistent data volume.

## Quick start

```bash
git clone https://github.com/HardAndHeavy/comfyui-rocm-docker
cd comfyui-rocm-docker
make run
```

ComfyUI appears at <http://localhost:8188> after the first start. The first run
creates `./data` and the overlay environment in it; a model is only downloaded
by `make test`, never by `make run`.

To use a published image without building:

```bash
docker run -d --name comfyui \
  --ipc=host \
  --device=/dev/kfd --device=/dev/dri \
  -v "$PWD/data:/data" \
  -e PUID="$(id -u)" -e PGID="$(id -g)" \
  -p 8188:8188 \
  hardandheavy/comfyui-rocm:latest
```
