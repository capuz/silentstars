---
repo: "HKUST-SAIL/tinyexp"
name: "tinyexp"
description: "One file. One CPU. One minute. Single-file PyTorch experiments to understand deep learning algorithms and test your own ideas. CPU benchmarks: 3D Gaussian splatting (10s), TinyVLM (25s), Tiny GPT (35s) on 1–2 threads after installation."
readmeQualityOk: true
url: "https://github.com/HKUST-SAIL/tinyexp"
homepage: "https://hkust-sail.github.io/tinyexp/"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["distributed-training", "pytorch", "pytorch-examples", "ddpm", "image-generation", "llm-finetuning", "lora", "video-generation", "flow-matching", "single-file"]
stars: 32
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 9
recentReleases: 5
createdAt: "2025-06-26T08:34:12Z"
lastCommitAt: "2026-12-20T14:52:33Z"
lastReleaseAt: "2026-12-20T08:24:44Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 69
maintainers: ["zengarden"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1008882029/c8886c98-e88e-43eb-9ead-9b93f4bd640c"
---

Single-file PyTorch experiments to understand deep learning algorithms and test your own ideas.

**Reconstruct a 3D duck on CPU.** After installation, one default run took [10 seconds](https://github.com/HKUST-SAIL/tinyexp/blob/HEAD/tinyexp/examples/README.md#cpu-experiments) on a single Intel Xeon Silver 4314 thread.<br>
Use your existing PyTorch and TorchVision. On a fresh Linux or Windows setup, [install CPU builds first](https://github.com/HKUST-SAIL/tinyexp/blob/HEAD/docs/getting-started.md#cpu-only-pytorch) to skip GPU downloads.

```bash
python -m pip install "tinyexp[pytorch]"
python -m tinyexp.examples.vision_3d.gaussian_splat_exp
```

  Left: four of the 24 training photos bundled with their camera poses. Right: 96 Gaussian splats learn to draw the duck from four new angles.<br>

Open `output/gaussian_splat_exp/comparison.png`. Look at the beak in the second column. Which is closer to the target, the nearest training photo or the model's rendering?
