---
repo: "dynalm-project/dynalm"
name: "dynalm"
description: "Run LLMs locally on Mac, Linux and Windows: an open-source llama.cpp and Ollama alternative with Metal GPU support, an OpenAI-compatible API server and continuous batching. Llama, Qwen, Gemma, Phi, Mistral, Granite (GGUF)."
readmeQualityOk: true
url: "https://github.com/dynalm-project/dynalm"
homepage: "https://dynalm.in"
language: "C++"
languages: ["C++"]
languagePcts: [87]
topics: ["apple-silicon", "continuous-batching", "cpu-inference", "gemma", "gguf", "inference-engine", "llama", "llama-cpp", "llm", "llm-inference"]
stars: 25
forks: 7
openIssues: 10
closedIssues: 18
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-10-03T10:53:57Z"
lastCommitAt: "2026-12-28T13:35:53Z"
lastReleaseAt: "2026-10-25T21:22:31Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 51
maintainers: ["sajosam", "modamaan", "Yash9334"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1403026674/904fd6ac-d189-4ee1-b71f-6adca2363558"
discussionCount: 1
---

# DynaLM: Run AI Models Locally on Your CPU or GPU

### A fast, private, open-source way to run Llama, Qwen, Gemma, DeepSeek and Phi on your own computer. One small program. No Python. No cloud. Works offline.

---

## What is DynaLM?

**DynaLM is a free program that runs AI chat models on your own computer.** It works on your
CPU and on your GPU, and it needs no internet once the model is downloaded.

- **One small program.** It needs no Python, PyTorch or Docker, and no background service.
- **Private.** Your prompts never leave your machine. There is no telemetry.
- **Familiar commands.** `pull`, `run` and `serve`, like Ollama.
- **Works with your tools.** It has a built-in OpenAI-compatible API (`/v1/chat/completions`,
  `/v1/completions`, `/v1/models`, streaming), so tools written for the OpenAI API, such as the
  OpenAI SDK, LangChain, LlamaIndex, Open WebUI, Continue.dev and Cursor, are designed to connect to it.
  For this release only DynaLM's own client and test suite are verified against it.
- **Built for many users.** Continuous batching, a paged KV cache and prefix sharing keep
  answers coming when several people use it at once.
