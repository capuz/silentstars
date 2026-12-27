---
repo: "neuralnet-cpp-dev/neuralnet.cpp"
name: "neuralnet.cpp"
description: "neuralnet.cpp is a lightweight C++ neural network framework, well suited to understanding training, inference, and model deployment from scratch. It can also be used in embedded or tiny AI service scenarios."
originalDescription: "neuralnet.cpp 是一个轻量级 C++ 神经网络框架，适合从零理解训练、推理和模型部署，也可以用于嵌入式或微型 AI 服务场景。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/neuralnet-cpp-dev/neuralnet.cpp"
language: "C++"
languages: ["C++"]
languagePcts: [76]
topics: ["cpp26", "cpp26-library", "machine-learning", "neural-networks", "vulkan-api", "vulkan-compute-shaders", "vulkan-engine"]
stars: 18
forks: 2
openIssues: 2
closedIssues: 21
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-15T00:08:06Z"
lastCommitAt: "2026-12-27T04:03:58Z"
lastReleaseAt: "2026-09-19T10:01:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 50
maintainers: ["EthanPeng-2048"]
openGraphImageUrl: "https://opengraph.githubassets.com/0091b7ce05cc7efa9f12bed4df8a39000427d277d15ae4730c04fd4eea5061f3/neuralnet-cpp-dev/neuralnet.cpp"
discussionCount: 2
---

# neuralnet.cpp

**A C++26 neural network library implemented from scratch**. It has no dependency on PyTorch/CUDA, offers both CPU and Vulkan GPU backends, and covers the full training and inference workflow from MLP to GPT. Its consumption surface is a **header-only abstraction layer plus dual-engine .so files** (CPU / Vulkan), which you can embed in your own project.

[Quick Start](#-快速-start) · [Why choose it](#为什么选它) · [What it does not do](#它不做什么) · [Docs](#文档) · [Contributing](#参与)

---

## 🚀 Quick Start

```bash
git -c url.https://github.com/.insteadOf=git@github.com: clone --recurse-submodules https://github.com/neuralnet-cpp-dev/neuralnet.cpp.git
cd neuralnet.cpp
cmake --preset dev && cmake --build --preset dev        # requires CMake ≥3.30 + Ninja + a GNU-driver Clang
```
