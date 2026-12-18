---
repo: "meta-models/muse-inference"
name: "muse-inference"
description: "muse-inference is a standalone inference engine for running Meta's Muse models locally, starting with Muse Glimmer."
readmeQualityOk: true
url: "https://github.com/meta-models/muse-inference"
language: "Python"
languages: ["Python"]
languagePcts: [96]
stars: 15
forks: 1
openIssues: 9
closedIssues: 7
watchers: 0
contributors: 8
recentReleases: 7
createdAt: "2026-12-08T00:25:25Z"
lastCommitAt: "2026-12-18T21:47:36Z"
lastReleaseAt: "2026-12-18T22:17:32Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 17
maintainers: ["mergennachin"]
openGraphImageUrl: "https://opengraph.githubassets.com/c5431fe3fcd1f748e147668ef817cc327b4c87faab4a44f65c329aa8b58942b1/meta-models/muse-inference"
---

# muse-inference

Run Meta's Muse models on your own machine. Local inference needs no API key.

You need macOS 26.2 or newer on Apple silicon, or Linux with an NVIDIA GPU or an AMD GPU supported by ROCm 10.0. Python 3.11+.

## Quickstart

**Set up an environment** with [uv](https://docs.astral.sh/uv/getting-started/installation/) (skip if yours is already active):

```sh
uv venv --python 3.12 .venv
source .venv/bin/activate
```

Use x86-64 Linux with glibc 2.34 or newer and an NVIDIA driver that supports CUDA 13.2.

Use x86-64 Linux with glibc 2.34 or newer, an AMD GPU driver, and the ROCm 10.0 runtime. Download the **10.0.0** wheels for `rocm-sdk-core`, `rocm-sdk-libraries`, and `rocm-sdk-device-<arch>` from [AMD’s wheel index](https://stable.repo.amd.com/rocm/whl-next/).

```sh
uv pip install --no-index --no-deps ./rocm_sdk_core-*.whl ./rocm_sdk_libraries-*.whl ./rocm_sdk_device_*.whl
```

See the [ROCm guide](https://github.com/meta-models/muse-inference/blob/HEAD/docs/rocm.md#prerequisites) to find the right device package for your GPU.

**Mac or NVIDIA CUDA:** Install from PyPI in the active environment:

```sh
uv pip install muse-inference
```
