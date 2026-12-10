---
repo: "51bodila/all-uncensored-ai"
name: "all-uncensored-ai"
description: "Your own uncensored AI on your computer or phone. One command checks your device, picks the best ranked model, installs and tunes it in Ollama. Free, offline, private."
readmeQualityOk: true
url: "https://github.com/51bodila/all-uncensored-ai"
homepage: "https://0xcodila.com/uncensored-ai/"
language: "Python"
languages: ["Python"]
languagePcts: [87]
topics: ["abliterated", "cli", "gguf", "llm", "local-ai", "local-llm", "offline-ai", "ollama", "privacy", "python"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-10T16:25:28Z"
lastCommitAt: "2026-12-10T18:46:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 46
maintainers: ["51bodila", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/718e01d5e69043a163db5d5bf31b5193d05ad8e52f61599aff83c8607e2a6425/51bodila/all-uncensored-ai"
---

One command checks your device, picks the best of hundreds of ranked models (uncensored builds next to the makers' originals), installs and tunes it. On a phone you get the exact file and 4 steps, and every model is on <a href="https://0xcodila.com/uncensored-ai/">0xcodila.com/uncensored-ai</a>.

Cloud AIs refuse or hedge on plenty of harmless questions, and every chat goes to their servers. Choosing a local uncensored model yourself means comparing over 100 models and their quants against your VRAM, and then Ollama's 4K default context (on cards under 24 GB) makes long chats forget how they started. uai does the choosing and the setup:

- It reads your GPU, RAM and free disk, then picks the strongest uncensored model that fits, or tells you if the one you chose fits.
- It installs Ollama and the model, then builds `my-ai` with a context sized to your free memory (8K to 64K).
- It tests the speed, and `uai test` asks 20 harmless questions that mainstream assistants often refuse.
