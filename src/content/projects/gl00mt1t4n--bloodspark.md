---
repo: "gl00mt1t4n/bloodspark"
name: "bloodspark"
description: "A tensor, autograd, and neural network library written in Blood."
readmeQualityOk: true
url: "https://github.com/gl00mt1t4n/bloodspark"
language: "Cuda"
languages: ["Cuda"]
languagePcts: [84]
topics: ["autograd", "deep-learning", "machine-learning", "blood", "neural-networks", "tensors"]
stars: 78
forks: 4
openIssues: 22
closedIssues: 10
watchers: 0
contributors: 4
recentReleases: 5
createdAt: "2026-12-28T08:26:20Z"
lastCommitAt: "2027-01-02T10:40:58Z"
lastReleaseAt: "2026-12-31T14:04:42Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 32
maintainers: ["gl00mt1t4n", "github-actions[bot]", "esshka"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1514836000/066fdb7a-effc-4f50-87f0-71f2369455be"
---

**Build and train neural networks in pure [Blood](https://github.com/anomalyco/blood).** BloodSpark is a tensor, autograd, and neural network library, from low-level tensor math to end-to-end model training.

> **Warning**
>
> **Work in progress (pre-`1.0`). Do not use in production.** Public APIs, internal kernels, and checkpoint formats may change between minor versions.

- **Tensors:** N-dimensional `f32` and `f64`, with broadcasting and views that don't copy data.
- **Autograd:** record a forward pass, get gradients back, and reuse the same memory every step.
- **Neural networks:** linear layers, normalization, embeddings, attention, and transformer blocks, with losses and optimizers included.
- **Built for Blood:** typed errors, explicit permissions, and no Python or C underneath.

---

## Install

Requires [Blood `0.0.23`](https://blood-lang.org) and Clang 16+. From your Blood package:

```sh
blood pkg add github:gl00mt1t4n/bloodspark@v0.2.0 --caps Fs,Random # x-release-please-version
```

`--caps Fs,Random` is only needed for checkpoint I/O and random weight init; pure tensor compute and autograd require neither.

---
