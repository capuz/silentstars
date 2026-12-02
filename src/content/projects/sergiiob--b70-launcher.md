---
repo: "SergiioB/b70-launcher"
name: "b70-launcher"
description: "Local desktop launcher for LLM inference on Intel Arc Pro B70 — rootless, stdlib-only, one-command install"
readmeQualityOk: true
url: "https://github.com/SergiioB/b70-launcher"
homepage: "https://xecores.com/match"
language: "Python"
languages: ["Python"]
languagePcts: [90]
topics: ["arc-pro-b70", "inference", "intel-arc", "launcher", "linux", "llama-cpp", "llm", "openvino", "python", "vllm"]
stars: 13
forks: 5
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 5
recentReleases: 10
createdAt: "2026-10-07T07:14:46Z"
lastCommitAt: "2026-12-02T00:00:41Z"
lastReleaseAt: "2026-10-13T21:46:30Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 63
maintainers: ["SergiioB", "devin-ai-integration[bot]", "Captain-Tripps"]
openGraphImageUrl: "https://opengraph.githubassets.com/71723829a9fed8d1ea5df5e926605b962b6d1ce7c265454f7bd8389c0946b3fe/SergiioB/b70-launcher"
discussionCount: 0
---

# B70 Launcher 0.6.23 (Linux source)

Local desktop launcher for LLM inference on the Intel Arc Pro B70. Model library → recipe pick (vLLM XPU / llama.cpp SYCL / OpenVINO / EXL3) → inspect the exact command → launch & test. Pure Python stdlib — no pip install, no bundled binaries.

```sh
curl -fsSL https://xecores.com/downloads/get.sh | sh
```

## How it looks

**How it works:** pick a model → pick an engine recipe (vLLM XPU / llama.cpp SYCL / OpenVINO / EXL3) → inspect the exact command (dry-run preview) → launch. Running servers survive restarts and are re-adopted; recipe updates arrive over the release channel and apply as state overlays — your install is never rewritten.

## Run it

```sh
b70-launcher                 # open the app
b70 list                     # models and engines on this machine
b70 launch qwen38-27b        # start a model and wait until it answers
b70 agent pi                 # open an agent on it: pi, omp, droid, codex or deepseek
b70 usage                    # tokens per agent, today and all time
b70 stop                     # stop the model
```
