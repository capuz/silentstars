---
repo: "beehive-lab/jitllm"
name: "jitllm"
description: "Java Inference Tornado toolkit: High performance LLM inference & serving for the JVM on GPUs"
readmeQualityOk: true
url: "https://github.com/beehive-lab/jitllm"
homepage: "https://beehive-lab.github.io/jitllm/"
language: "Java"
languages: ["Java"]
languagePcts: [97]
topics: ["accelerators", "compilers", "gpu", "java", "java21", "llama3", "nvidia", "gguf", "llm", "mistral"]
stars: 305
forks: 45
openIssues: 25
closedIssues: 33
watchers: 9
contributors: 15
recentReleases: 0
createdAt: "2025-05-10T20:07:17Z"
lastCommitAt: "2026-12-15T10:04:22Z"
lastReleaseAt: "2026-07-28T07:47:21Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 91
undervaluedScore: 38
maintainers: ["stratika", "kotselidis", "mikepapadim"]
openGraphImageUrl: "https://opengraph.githubassets.com/4a4d90f4e9a560f855c514bc2bd74ae415d6d37a5e0cb4df8fc3420da6994a76/beehive-lab/jitllm"
discussionCount: 2
---

# jitLLM: LLM inference & serving for the JVM, on any GPU

-----------

### Think vLLM — but pure Java, and it runs on **any** GPU.

**jitLLM** is a JVM-native LLM inference and serving engine. You write and ship plain Java; [**TornadoVM**](https://github.com/beehive-lab/TornadoVM) JIT-compiles the hot transformer kernels to **CUDA, OpenCL, HIP, or Apple Metal** at runtime — no JNI glue, no second toolchain, no native rebuild per GPU.

One `.jar` runs the same model on **NVIDIA, Intel, AMD, and Apple Silicon**.

Serve it behind an **OpenAI-compatible API**, embed it in **LangChain4j**, **Quarkus** or **Spring AI**, or run it from the CLI in one line.

-----------
