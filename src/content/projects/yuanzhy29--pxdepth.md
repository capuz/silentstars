---
repo: "yuanzhy29/PXDepth"
name: "PXDepth"
description: "PXDepth: Pixel-Space Modeling for Structure Preserving Monocular Depth Estimation"
readmeQualityOk: true
url: "https://github.com/yuanzhy29/PXDepth"
homepage: "https://yuanzhy29.github.io/PXDepth-Page/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["3d-reconstruction", "monocular-depth-estimation"]
stars: 32
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-08-15T13:31:06Z"
lastCommitAt: "2026-12-28T13:54:45Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 67
undervaluedScore: 11
maintainers: ["yuanzhy29", "karimknaebel"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee70c32b3cb76e32971b88a552fdf0f7277c1d7b50e034950e6c7884c3654e8b/yuanzhy29/PXDepth"
---

PXDepth separates global context encoding from pixel-space depth prediction, using a Global Context Encoder and a Pixel-Space Depth Predictor.

## 🚀 Quick Start

### Installation

```bash
git clone https://github.com/yuanzhy29/PXDepth.git
cd PXDepth
conda create -n pxdepth python=3.11 -y
conda activate pxdepth
# Use your preferred version if needed.
pip install torch==2.11.0 torchvision==0.26.0 torchaudio==2.11.0 --index-url https://download.pytorch.org/whl/cu128
pip install -r requirements.txt
```

### Checkpoints

Download our [pretrained model](https://huggingface.co/yuanzhy29/PXDepth/tree/main) under the `checkpoints/` directory. In addition, [MoGe-2](https://huggingface.co/microsoft/moge-2-vitl-normal) is required to recover metric scale for point cloud reconstruction. Your files should be organized as follows:

```text
checkpoints/
├── pxdepth/
│   └── model.pt
└── moge-2-vitl-normal/
    └── model.pt
```

## 🔍 Inference

Run inference on one image or all images under a directory:

```bash
python scripts/infer.py \
  --input example_images \
  --output output \
  --checkpoint checkpoints/pxdepth/model.pt \
  --fp16
```

Each image produces:
