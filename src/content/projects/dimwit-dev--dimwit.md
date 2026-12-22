---
repo: "dimwit-dev/dimwit"
name: "dimwit"
description: "Typed tensor library for Scala, using Jax as a computational engine"
readmeQualityOk: true
url: "https://github.com/dimwit-dev/dimwit"
language: "Scala"
languages: ["Scala"]
languagePcts: [98]
stars: 25
forks: 2
openIssues: 4
closedIssues: 23
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-12-27T06:18:04Z"
lastCommitAt: "2026-12-22T20:21:10Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 55
maintainers: ["marcelluethi", "benikm91"]
openGraphImageUrl: "https://opengraph.githubassets.com/c66aa16bdb6705e9838bf5c2edd549f6419e61e9f8a8c441a9b85d8b2ac37970/dimwit-dev/dimwit"
discussionCount: 0
---

# DimWit - Tensor programming with wit


## Why DimWit?

Why yet another tensor library? With untyped tensors, the meaning of each axis lives only in the programmer's head. DimWit puts it into the types, e.g. `Tensor2[Batch, Feature, Float32]`, without sacrificing runtime speed:

- **Easier to understand.** Concepts become types, so the compiler helps keep them apart, sharpening the thinking about the problem.
- **Easier to review.** The meaning of each axis is part of the code, streamlining code reviews, which matters all the more in the era of AI-generated code.
- **Names are a shared vocabulary.** Axes like `Batch` or `Feature` name the concepts of the domain, so the code reads close to the theory behind it. They become a shared vocabulary for your team and your AI agents, whether you discuss code, review it or prompt for it.
- **Fast.** DimWit is on par with JAX: under `jit`, a function is traced once and the compiled XLA program runs without Scala in the loop. [GPT-2 in DimWit](https://github.com/dimwit-dev/deepwit/tree/main/examples/src/main/scala/deepwit/examples/gpt) (124M parameters, trained from scratch on 10B tokens) trains as fast as in plain JAX.
