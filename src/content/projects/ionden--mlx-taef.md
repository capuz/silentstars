---
repo: "IonDen/mlx-taef"
name: "mlx-taef"
description: "Tiny AutoEncoders (TAESD family) for diffusion latents on Apple Silicon — pure MLX. Live previews + low-memory decode for FLUX.1, FLUX.2 Klein, SD1.x, SDXL."
readmeQualityOk: true
url: "https://github.com/IonDen/mlx-taef"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["apple-silicon", "diffusion", "flux", "mflux", "mlx", "stable-diffusion", "taef", "taesd", "vae", "latent-preview"]
stars: 13
forks: 3
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-05-13T18:37:53Z"
lastCommitAt: "2026-12-11T19:54:48Z"
lastReleaseAt: "2026-06-14T09:50:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 96
undervaluedScore: 44
maintainers: ["IonDen"]
openGraphImageUrl: "https://opengraph.githubassets.com/25c08cb8e513cded18feebceb051d62a3eb7dc75a6ec21e8c2ce10c475070831/IonDen/mlx-taef"
fundingLinks: ["GITHUB:https://github.com/IonDen"]
discussionCount: 0
---

# mlx-taef

Image models such as FLUX show nothing until the last of many steps. `mlx-taef` is a set of tiny decoders, written for [MLX](https://github.com/ml-explore/mlx) on Apple Silicon, that turn the model's in-progress data (its latent) into a viewable picture at any step.

You need it if you generate images with mflux, the MLX image-generation tool, and want to watch them form.

- Preview an mflux generation every few steps.
- Decode in ~30 ms where the model's full decoder (its VAE) takes ~0.3 s ([M1 Max, 512×512; TAEF1 2026-08-09, TAEF2 2026-09-17](https://github.com/IonDen/mlx-taef/blob/main/docs/benchmarks.md)).
- Decode in a fraction of the full decoder's memory by calling the small decoder directly ([`decode_flux_latent.py`](https://github.com/IonDen/mlx-taef/blob/main/examples/decode_flux_latent.py)), not the preview.
- Work with FLUX.1, FLUX.2 Klein, FLUX 3 Image Klein, Z-Image, Qwen-Image, Krea 2 and Stable Diffusion ([Variants](https://github.com/IonDen/mlx-taef#variants)).

```bash
pip install mlx-taef
```
