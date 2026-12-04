---
repo: "ParamThakkar123/simulusion"
name: "simulusion"
description: "A modular PyTorch library designed for learning, training, and deploying world models across various environments."
readmeQualityOk: true
url: "https://github.com/ParamThakkar123/simulusion"
homepage: "https://simulusion.co/docs"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["pytorch", "reinforcement-learning", "world-models", "ai-agents", "dreamer", "generative-ai", "latent-dynamics", "model-based-rl", "pytorch-implementation", "research"]
stars: 48
forks: 11
openIssues: 26
closedIssues: 56
watchers: 2
contributors: 9
recentReleases: 1
createdAt: "2025-11-14T20:20:26Z"
lastCommitAt: "2026-12-04T04:43:07Z"
lastReleaseAt: "2026-10-25T14:06:16Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 92
undervaluedScore: 56
maintainers: ["ParamThakkar123", "Vamsi-2581", "TheHollowHiddenSoul"]
openGraphImageUrl: "https://opengraph.githubassets.com/d8c6320e7a19f77fd022f1738b0bb6fffed72988e413de0739b70ff8d42d4c3b/ParamThakkar123/simulusion"
discussionCount: 1
---

> **Formerly TorchWM.** The project was renamed to Simulusion for 1.0 and is
> published on PyPI as `simulusion`: `pip install simulusion`, then `import simulusion`.

**Simulusion brings the major world-model families together under a single PyTorch API.** Train Dreamer, PlaNet, JEPA, IRIS, DIAMOND, DiT, and Genie agents through `create_config` / `create_model` / `make_env`, or drop down to their encoders, decoders, and latent-dynamics backbones to compose your own architecture. Environment adapters (Gym/Gymnasium, DeepMind Control, MuJoCo, Brax, Atari, Unity ML-Agents) and ONNX / TorchScript / TensorRT export come built in.

## See it in action

Every model ships with a demo that trains from scratch on a laptop GPU (RTX
3050, 4 GB) and records what it learned. Most are one-to-two-hour runs, not
paper-scale results: the point is to show what each model does. DreamerV3's
joint-state run follows the paper's protocol for its task.
