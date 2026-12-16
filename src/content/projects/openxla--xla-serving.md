---
repo: "openxla/xla-serving"
name: "xla-serving"
description: "XLA Serving Engine: All-purpose serving component for the XLA-based software ecosystem"
readmeQualityOk: true
url: "https://github.com/openxla/xla-serving"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [71, 24]
stars: 36
forks: 4
openIssues: 3
closedIssues: 11
watchers: 2
contributors: 122
recentReleases: 2
createdAt: "2026-02-12T14:51:45Z"
lastCommitAt: "2026-12-16T01:13:20Z"
lastReleaseAt: "2026-11-03T17:54:26Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 52
maintainers: ["olegshaldybin", "SiqiaoWu1993", "sakakuGH"]
openGraphImageUrl: "https://opengraph.githubassets.com/699d4bbba02c877e81b4dae4eeeff1b1bcbbc659c80a2b971508639c3c0ccbf9/openxla/xla-serving"
---

# XLA Serving Engine

XLA Serving Engine (XSE) is a C++ inference runtime and model packaging toolkit for
the OpenXLA ecosystem. Export a model once from JAX (Flax, Keras 3, or plain
`jax.jit`) or from PyTorch via [torchax](https://github.com/pytorch/xla/tree/master/torchax);
serve it on CPU, NVIDIA GPU, or Cloud TPU from a single self-contained bundle,
with no Python in the request path.

**Documentation: <https://xla-serving.readthedocs.io>**

## Why XLA Serving Engine

- **Native XLA from training to production.** Export uses `jax.export` to
  capture StableHLO and an [Orbax](https://github.com/google/orbax) checkpoint
  directly—no graph conversion to ONNX or TensorFlow, and full support for
  custom XLA calls, Pallas kernels, and multi-device sharding.
- **No Python on the serving path.** A standalone C++ server handles gRPC,
  dynamic request batching, host-side pre- and post-processing, and PJRT/IFRT
  device execution in one process without GIL contention or a multi-gigabyte
  Python environment.
- **One portable artifact across hardware.** A single exported directory can
  carry lowerings for `cpu`, `cuda`, and `tpu`.
