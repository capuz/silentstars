---
repo: "hummat/mini-mesh"
name: "mini-mesh"
description: "Create detailed, textured 3D meshes of anything from a short smartphone video."
readmeQualityOk: true
url: "https://github.com/hummat/mini-mesh"
homepage: "https://hummat.github.io/mini-mesh/"
language: "Python"
languages: ["Python"]
languagePcts: [67]
topics: ["3d-modeling", "3d-reconstruction", "colmap", "computer-vision", "mesh-generation", "neural-rendering", "neus", "python", "structure-from-motion", "surface-reconstruction"]
stars: 29
forks: 1
openIssues: 13
closedIssues: 26
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2025-01-21T08:35:28Z"
lastCommitAt: "2026-12-22T08:55:50Z"
lastReleaseAt: "2026-12-18T03:59:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "under_pressure"]
healthScore: 91
undervaluedScore: 61
maintainers: ["hummat"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/919912585/df1243a6-9f24-45be-8320-478f9c8739b1"
fundingLinks: ["GITHUB:https://github.com/hummat", "PATREON:https://patreon.com/hummat", "KO_FI:https://ko-fi.com/hummat", "BUY_ME_A_COFFEE:https://buymeacoffee.com/hummat"]
discussionCount: 1
---

# mini-mesh

Create detailed, textured 3D meshes of anything from a short smartphone video.

|                                   |                               |                                       |
|:---------------------------------:|:-----------------------------:|:-------------------------------------:|
|  |  |  |
|  |  |  |

_Head over to the repository's [**GitHub** Pages site](https://hummat.github.io/mini-mesh) for a prettier and more
interactive version of this README!_

## Quick Start

Requires [Docker](https://docs.docker.com/get-docker), an NVIDIA GPU with 12GB+ VRAM (6GB minimum), and the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html).

```bash
docker/run.sh /path/to/your/video/or/images
```

This uses a Docker image and runs the full pipeline through the checked-out
repository wrapper. Add `--help` for options.

For an object you filmed all round with a phone, mask it and let the `object` preset train:

```bash
docker/run.sh /path/to/video.mp4 video --sharpest sfm --undistort process --mask sam3
```
