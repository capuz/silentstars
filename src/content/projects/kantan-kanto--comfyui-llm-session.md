---
repo: "kantan-kanto/ComfyUI-LLM-Session"
name: "ComfyUI-LLM-Session"
description: "Local LLM session nodes for ComfyUI that run GGUF models with llama.cpp without external runtimes like Ollama. Supports image analysis, audio analysis, user-model chat, and model-to-model dialogue with Muse Glimmer 1.5, Inkling 2 Mini, Qwen4, Qwen3.6, Qwen3.5, Gemma 4, MiniCPM-V and Nemotron on compatible backends."
readmeQualityOk: true
url: "https://github.com/kantan-kanto/ComfyUI-LLM-Session"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["chatbot", "comfyui", "comfyui-custom-nodes", "comfyui-nodes", "gemma", "gemma4", "gguf", "inkling", "inkling-2-mini", "llama-cpp"]
stars: 44
forks: 4
openIssues: 1
closedIssues: 14
watchers: 1
contributors: 1
recentReleases: 7
createdAt: "2026-01-25T10:47:24Z"
lastCommitAt: "2027-01-01T11:38:14Z"
lastReleaseAt: "2027-01-01T11:43:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 51
maintainers: ["kantan-kanto"]
openGraphImageUrl: "https://opengraph.githubassets.com/01372d73d5f6620b1e3a63f372348e78f436d93b779246da62be74094add6876/kantan-kanto/ComfyUI-LLM-Session"
---

# ComfyUI-LLM-Session
[en | [ja](https://github.com/kantan-kanto/ComfyUI-LLM-Session/blob/HEAD/README.ja.md)]

**Version:** 1.10.0
**License:** GPL-3.0

A local LLM execution environment that runs GGUF models via llama.cpp entirely inside **ComfyUI**, without external runtimes such as Ollama.

Supports text chat, image analysis, and Gemma 4 audio input on compatible backends with recent open-weight models such as Meta's Muse Glimmer 1.5, Thinking Machines' Inkling 2 Mini, Qwen4, Qwen3.6, Qwen3.5, Gemma 4, MiniCPM-V 4.6, and Nemotron-Nano. See [COMPATIBILITY.md](https://github.com/kantan-kanto/ComfyUI-LLM-Session/blob/HEAD/COMPATIBILITY.md) for the full list of tested models.

In addition to user–model chat, it also supports model-to-model dialogue where different models or roles can build on, critique, and revise each other's responses, or simulate conversations to test whether prompts and role settings behave as intended.

---

The following notes are intended for existing users upgrading to the `1.1.x` / `1.2.x` / `1.3.x` series.
