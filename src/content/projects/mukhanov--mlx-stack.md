---
repo: "mukhanov/mlx-stack"
name: "mlx-stack"
description: "Native macOS menu-bar app that serves local MLX and llama.cpp models to coding agents over OpenAI and Anthropic APIs on localhost, with model manager and live monitor"
readmeQualityOk: true
url: "https://github.com/mukhanov/mlx-stack"
language: "Python"
languages: ["Python", "Swift"]
languagePcts: [67, 32]
topics: ["apple-silicon", "coding-agents", "homebrew", "llama-cpp", "local-llm", "macos", "menu-bar", "mlx", "swiftui"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-19T16:04:44Z"
lastCommitAt: "2026-12-05T12:27:17Z"
lastReleaseAt: "2026-12-05T12:27:45Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 35
maintainers: ["mukhanov"]
openGraphImageUrl: "https://opengraph.githubassets.com/5674e5115de186e545c520ca739d641137c66ec4b4afc4b35b197145edf0e35e/mukhanov/mlx-stack"
---

# MLX Stack

Turn an Apple Silicon Mac into a local AI server for text and images. MLX Stack is a native macOS menu-bar app that runs language models through [MLX](https://github.com/ml-explore/mlx-lm) or [llama.cpp](https://github.com/ggml-org/llama.cpp) and image models through [MFLUX](https://github.com/mflux-community/mflux), connects them to coding agents over localhost and shows their speed, context and memory use. The Python backend and `uv` ship inside the app; separate Python and `uv` installations are not required. Models and coding-agent CLIs are not bundled.

Why this instead of a plain server: per-model launches sized against your free RAM with a live memory forecast shared by text and image models, OpenAI and Anthropic endpoints with model aliases, generated configs for the agents you actually use, a real loading progress bar, a native Studio for generating and editing images, and no telemetry from MLX Stack.
