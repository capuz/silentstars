---
repo: "Keio-CSG/FWL-ToPM"
name: "FWL-ToPM"
description: "[NeurIPS 2026 main] Official Implementation of \"Towards Real-Time Full-Waveform LiDAR Transformers via Intensity-Guided Token Reduction and Physics-Aware Augmentation\""
readmeQualityOk: true
url: "https://github.com/Keio-CSG/FWL-ToPM"
homepage: "https://keio-csg.github.io/FWL-ToPM/"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [63, 25]
topics: ["full-waveform-lidar", "full-waveform-lidar-data", "lidar", "token-merging", "token-pruning"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 10
recentReleases: 0
createdAt: "2026-10-01T01:28:57Z"
lastCommitAt: "2026-12-01T21:48:25Z"
status: "thriving"
tags: []
healthScore: 93
undervaluedScore: 44
maintainers: ["kentaroy47", "claude", "ryhara"]
openGraphImageUrl: "https://opengraph.githubassets.com/d73d30b78b8e3386851ba3ac9be69e790187d58be83e609e586c7ae87ed5c70f/Keio-CSG/FWL-ToPM"
---

# FWL-ToPM Project Page

Project page for **"Towards Real-Time Full-Waveform LiDAR Transformers via Intensity-Guided Token Reduction and Physics-Aware Augmentation"** (NeurIPS 2026).

Live page: https://keio-csg.github.io/FWL-ToPM/

## OOD Test Set

The out-of-distribution test set used in the paper is on the Hugging Face Hub: [arutema47/FWL-ToPM-OOD](https://huggingface.co/datasets/arutema47/FWL-ToPM-OOD).
It has 500 full-waveform LiDAR frames from 10 viewpoints, recorded at a location separate from [Ghost-FWL](https://keio-csg.github.io/Ghost-FWL/) with the same sensor and labels (noise / object / glass / ghost).
It uses the same WebDataset format as [ryhara/Ghost-FWL](https://huggingface.co/datasets/ryhara/Ghost-FWL), so the [Ghost-FWL](https://github.com/Keio-CSG/Ghost-FWL) loaders read it unchanged.
Access is gated (CC BY-NC 4.0): accept the terms on the dataset page, then `hf auth login`.

```python
from huggingface_hub import snapshot_download

path = snapshot_download("arutema47/FWL-ToPM-OOD", repo_type="dataset")
```

## Local preview

```bash
python -m http.server 8000
# open http://localhost:8000/
```
