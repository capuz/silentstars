---
repo: "nntile/nntile"
name: "nntile"
description: "A neural network training framework within a task-based parallel programming paradigm"
readmeQualityOk: true
url: "https://github.com/nntile/nntile"
language: "C++"
languages: ["C++"]
languagePcts: [79]
topics: ["deep-learning", "deep-neural-networks", "distributed", "machine-learning", "ml", "python", "neural-network-tensorflow"]
stars: 57
forks: 10
openIssues: 16
closedIssues: 66
watchers: 3
contributors: 9
recentReleases: 1
createdAt: "2024-01-24T11:38:35Z"
lastCommitAt: "2026-11-30T15:20:47Z"
lastReleaseAt: "2026-09-10T20:22:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 53
maintainers: ["Muxas", "cursoragent", "amkatrutsa"]
openGraphImageUrl: "https://opengraph.githubassets.com/a92dc07fb1be4dacb440658bfb47c5631acedfd403c22a400b749b76ad87ce5b/nntile/nntile"
discussionCount: 0
---

NNTile
======

## General purpose

**NNTile** is a framework for training large neural networks. It relies on a
task-based parallel programming paradigm that distributes computations across
available hardware resources dynamically and moves data asynchronously.
NNTile 2.0 runs on NNHaul, single-GPU CUDA, with chunk-addressable kernels.

## Install (Python product)

Plain CMake defaults to building **libnntile**, **libtorch_nntile**, and the
installable **torch_nntile** pip wheel (needs PyTorch on `CMAKE_PREFIX_PATH`).
Build the wheel: [torch_nntile/README.md](https://github.com/nntile/nntile/blob/HEAD/torch_nntile/README.md).

```bash
TORCH_PREFIX=$(python3 -c 'import torch; print(torch.utils.cmake_prefix_path)')
cmake -S . -B build -GNinja -DCMAKE_PREFIX_PATH="$TORCH_PREFIX"
cmake --build build -j$(nproc)
# → build/wheelhouse/torch_nntile-*.whl  (linux_x86_64; no bundled libs)
pip install --force-reinstall build/wheelhouse/torch_nntile-*.whl
# The unrepaired local wheel links the build tree: run Python with
export LD_LIBRARY_PATH="$PWD/build/torch_nntile:$PWD/build/nntile:$PWD/build/nnhaul:${LD_LIBRARY_PATH:-}"
```
