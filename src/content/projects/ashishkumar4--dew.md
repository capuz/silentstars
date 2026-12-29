---
repo: "AshishKumar4/dew"
name: "dew"
description: "A nice ML framework based on Jax/Flax. Continuation of https://github.com/AshishKumar4/FlaxDiff"
readmeQualityOk: true
url: "https://github.com/AshishKumar4/dew"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["diffusion-models", "distributed-training", "flax", "flax-linen", "fsdp", "jax", "jepa", "llm-training", "llm-training-from-scratch", "ml-library"]
stars: 5
forks: 0
openIssues: 21
closedIssues: 19
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-09-01T17:07:56Z"
lastCommitAt: "2026-12-29T00:01:54Z"
lastReleaseAt: "2026-11-05T08:09:48Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "under_pressure"]
healthScore: 89
undervaluedScore: 55
maintainers: ["AshishKumar4"]
openGraphImageUrl: "https://opengraph.githubassets.com/070892c441c27a1c05fa7888aec32542ba623f0f1bec5c762927675646276a86/AshishKumar4/dew"
---

# Dew

Model training with JAX and Flax

[Documentation](https://dewml.dev) · [Installation](#installation) · [Examples](https://github.com/AshishKumar4/dew/tree/main/examples) · [API reference](https://github.com/AshishKumar4/dew/blob/main/docs/reference/core-api.md)

Dew is a JAX framework for training language models, image and video diffusion models, and JEPA encoders. It comes with common model architectures and training objectives, and one trainer handles optimization, sharding across devices, evaluation and checkpoints for all of them.

Dew started as a fork of [FlaxDiff](https://github.com/AshishKumar4/FlaxDiff), the diffusion-only framework I have been building and refining for years. With FlaxDiff I trained Stable Diffusion-style text-to-image models from scratch on more than 400M text-image pairs, on 128 TPU v4 chips.

You can use the built-in architectures, load a supported Hugging Face checkpoint, or train your own Flax model. Variables and training state are ordinary JAX PyTrees, optimizers are Optax transformations, data loading uses Grain, and checkpoints use Orbax.
