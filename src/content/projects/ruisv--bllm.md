---
repo: "ruisv/bllm"
name: "bllm"
description: "On-board LLM/VLM runtime for D-Robotics RDK S100/S100P/S600 (BPU). A C++17 wrapper over the OE-LLM runtime with a clean task-style API."
originalDescription: "On-board LLM/VLM runtime for D-Robotics RDK S100/S100P/S600 (BPU). A C++17 wrapper over the OE-LLM runtime with a clean task-style API."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ruisv/bllm"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [53, 44]
stars: 20
forks: 1
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-07-06T09:24:24Z"
lastCommitAt: "2026-12-15T09:56:40Z"
lastReleaseAt: "2026-08-21T01:40:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 37
maintainers: ["ruisv"]
openGraphImageUrl: "https://opengraph.githubassets.com/27c991005b350664e38273c4b31653b3daa017241f0eaa8bd7b929de28f6a11d/ruisv/bllm"
---

# BLLM — On-Device LLM Framework for RDK BPU

**Simplified Chinese** | [English](https://github.com/ruisv/bllm/blob/HEAD/README.en.md)

> ### Get a large language model running on your board in a few minutes.
> A unified C++ / Python session-style API: chat, streaming, multimodal, structured output, and an OpenAI-compatible service, all running on the onboard BPU. **Built on the official general-purpose runtime, with no extra LLM SDK required.**

```python
import bllm

llm = bllm.load("~/models/qwen3.5-2b")           # one directory = one model
for chunk in llm.stream_chat("用一句话介绍北京"):
    print(chunk, end="", flush=True)
```

```bash
conda install -c https://mirrors.ruis.ai/conda -c conda-forge bllm
```

It is the LLM sister library of the vision framework [**bcdl**](https://github.com/ruisv/bcdl) (RDK BPU vision inference). The two share the same BPU and can be scheduled together.
