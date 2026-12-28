---
repo: "H0NEYP0T-466/BTSC-UNet-ViT"
name: "BTSC-UNet-ViT"
description: "🧠 BTSC-UNet-ViT— a brain tumor segmentation & classification system combining Vision Transformers (ViT) for tumor detection and UNet for precise pixel-level segmentation from MRI scans. Features smart conditional inference,advanced preprocessing,  90k+ augmented MRI samples, and full-stack deployment with real-time inference ."
readmeQualityOk: true
url: "https://github.com/H0NEYP0T-466/BTSC-UNet-ViT"
homepage: "https://btsc-unet-vit.vercel.app"
language: "Python"
languages: ["Python", "Jupyter Notebook"]
languagePcts: [52, 42]
topics: ["deep-learning", "computer-vision", "medical-imaging", "brain-tumor", "mri", "image-segmentation", "unet", "vision-transformer", "vit", "pytorch"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-12-10T12:25:27Z"
lastCommitAt: "2026-12-28T13:54:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 45
maintainers: ["H0NEYP0T-466"]
openGraphImageUrl: "https://opengraph.githubassets.com/f40dee7e91fdd626224138507fc1dc278d51cbcda0ebcdb327eb9b7a65d59738/H0NEYP0T-466/BTSC-UNet-ViT"
---

---

## 📑 Table of Contents

1. [What This Is](#-what-this-is)
2. [Results](#-results)
3. [The Domain-Shift Finding](#-the-domain-shift-finding)
4. [Architecture](#-architecture)
5. [Dataset](#-dataset)
6. [Multi-Model Deployment](#-multi-model-deployment)
7. [Quick Start](#-quick-start)
8. [How to Use](#-how-to-use)
9. [API Endpoints](#-api-endpoints)
10. [Project Structure](#-project-structure)
11. [Tech Stack](#-tech-stack)
12. [Reproducing the Training](#-reproducing-the-training)
13. [License](#-license)
14. [Citation](#-citation)
15. [Contact](#-contact)

---

## 🎯 What This Is

**BTSC-UNet-ViT** is an end-to-end brain MRI analysis pipeline: classify a scan into four classes (no tumor, glioma, meningioma, pituitary), and segment the tumor **only when one is detected**.

It is not a single model — it is a **four-model system**. Two classifiers (ViT-B/16, EfficientNetV2-B2) and two segmenters (U-Net, EfficientNetV2-S U-Net++ with scSE attention) are served through one FastAPI backend. The frontend lets you pick which pair runs per request, models load lazily on first use, and the six-stage enhancement pipeline can be toggled on or off per request.
