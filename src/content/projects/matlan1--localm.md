---
repo: "Matlan1/localm"
name: "localm"
description: "Run local LLMs fully offline - chat, coding agent, image, music, video generation, knowledge/RAG, voice. Privacy-first, with GUI and CLI, no cloud required."
readmeQualityOk: true
url: "https://github.com/Matlan1/localm"
language: "Python"
languages: ["Python"]
languagePcts: [87]
topics: ["coding-agent", "gguf", "llama-cpp", "llm", "mcp", "offline-first", "ai-assistant", "local-llm", "privacy", "rag"]
stars: 10
forks: 3
openIssues: 0
closedIssues: 89
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-06-08T06:50:48Z"
lastCommitAt: "2026-12-25T03:29:05Z"
lastReleaseAt: "2026-10-15T06:29:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 59
maintainers: ["Matlan1"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1262619115/f021ffb6-b42b-4838-bf61-00e3aa12df44"
discussionCount: 2
---

LocaLM is a program that downloads AI models and runs them on your computer. You use it in the browser or in a terminal. Other
programs can use the models through an OpenAI, Anthropic or Ollama compatible API, or through MCP.

It runs on Windows and Linux with AMD, NVIDIA and Intel graphics, or without a graphics card. macOS is experimental.

## Install

**Windows:** download `localm-<version>.zip` from the [latest release](https://github.com/Matlan1/localm/releases/latest),
unpack it into a folder of its own, and double-click `setup-gui.bat`. LocaLM stays in that folder.

**Linux and macOS:**

```bash
curl -fsSL https://raw.githubusercontent.com/Matlan1/localm/master/install.sh | bash
```

Setup finds your graphics card, installs the matching build, and brings its own Python. The [install guide](https://github.com/Matlan1/localm/blob/HEAD/docs/install.md)
also covers `pip install localm`, Docker, and installing by hand.

## First steps

Start LocaLM from its shortcut or menu entry, pick a model on the Models page, and chat. In a terminal it is three commands:
