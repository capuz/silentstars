---
repo: "AKDworks/Synapane"
name: "Synapane"
description: "Lightweight interface for local neural networks on llama.cpp"
originalDescription: "Лёгкий интерфейс для локальных нейросетей на llama.cpp"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/AKDworks/Synapane"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [84]
topics: ["ai-chat", "gguf", "llama-cpp", "local-llm", "react", "typescript", "windows"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-15T18:22:14Z"
lastCommitAt: "2026-12-16T16:46:15Z"
lastReleaseAt: "2026-12-16T16:46:28Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 17
maintainers: ["AKDworks"]
openGraphImageUrl: "https://opengraph.githubassets.com/a6064ed02934c39b03aabb76337be440f965dcf8a39abd4f20a64c6f2d5aa7e4/AKDworks/Synapane"
---

## What it is

Synapane runs a neural network on your graphics card. Messages and files never leave your computer, and no cloud, accounts, or subscriptions are needed.

Synapane manages llama.cpp itself: it downloads llama.cpp and the model, starts `llama-server`, monitors video memory, and unloads the model when the window is closed.

## Installation

You need Windows 10 or 11 and [Node.js 24](https://nodejs.org/).

```powershell
npm install
npm run shortcut
```

`npm run shortcut` creates “Synapane” (separate window) and “Synapane in browser” (tab) shortcuts on the desktop. Without the shortcut, Synapane starts with `npm start`.

On first launch, the setup wizard looks for llama.cpp and models on your drives. If none are found, it downloads a llama.cpp build for your graphics card (CUDA for NVIDIA, Vulkan for others) and a model from the catalog.
