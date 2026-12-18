---
repo: "wchawkins/pumila"
name: "pumila"
description: "An on-prem code agent for small local models (Ollama), built for Apple Silicon Macs: the Mac mini and Mac Studio"
readmeQualityOk: true
url: "https://github.com/wchawkins/pumila"
homepage: "https://pumila.dev"
language: "Python"
languages: ["Python"]
languagePcts: [87]
topics: ["agent-client-protocol", "ai-coding-assistant", "apple-silicon", "coding-agent", "local-llm", "mac-mini", "ollama"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 7
createdAt: "2026-12-12T16:14:53Z"
lastCommitAt: "2026-12-18T21:30:35Z"
lastReleaseAt: "2026-12-18T19:50:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 58
maintainers: ["wchawkins"]
openGraphImageUrl: "https://opengraph.githubassets.com/975ce5253c8577a664373184a2ed657cdce9f95b94e9ff7bcc116cdf04837512/wchawkins/pumila"
---

# pumila

**An on-prem code agent built for small local models on Apple Silicon Macs: the Mac mini and the smaller Mac Studio.**

pumila runs entirely on your own hardware through [Ollama](https://ollama.com). No cloud API, no telemetry.
It's designed around what small models (roughly 4–14B parameters) can do reliably in a Mac's shared memory, and it's measured on a 16 GB Mac. It also runs on Linux and Windows:

- **One model in memory at a time.** Switching models unloads the others first, so they never compete for GPU memory.
- **Edits small models get right:** search/replace edits that tolerate indentation slips and quote the closest lines when they miss, line-windowed file reads, trimmed tool output, and a cheap repo map.
- **Safe by default:** the agent can't leave the project folder; edits and commands ask first; every turn can be undone.
- **Routing that knows a model swap costs seconds.** It chooses a model once per task and stays with it unless switching is clearly worth it.
- **Prompts and tools measured with evals**, not guesswork. See [Evals](https://github.com/wchawkins/pumila#evals).
