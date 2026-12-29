---
repo: "dadwritestech/parmanu"
name: "parmanu"
description: "A local-first coding agent for open-weight models"
readmeQualityOk: true
url: "https://github.com/dadwritestech/parmanu"
homepage: "https://parmanu.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["ai-agent", "cli", "coding-agent", "developer-tools", "gguf", "llama-cpp", "local-llm", "open-weight-models", "openai-compatible", "qwen"]
stars: 16
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-12-05T09:09:03Z"
lastCommitAt: "2026-12-29T22:47:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 37
maintainers: ["dadwritestech"]
openGraphImageUrl: "https://opengraph.githubassets.com/034000204b7a5e39bbce79f6f228aae52e806f5a61053446c3394ebd3adcbf7b/dadwritestech/parmanu"
---

# parmanu

A coding agent for small local models. parmanu makes a 9B model plan, run your checks, and ask for help instead of guessing.
It talks to any OpenAI-compatible server (llama.cpp, LlamaForge, vLLM) and works in your project directory.

```
parmanu                         # the chat, in a terminal
parmanu "why does add() fail?"  # the chat, starting with a message
anu -p "fix the failing test in src/add.ts"   # one headless run, then exit
```

## Benchmarks

All benchmarks, with method and every run: [parmanu.dev/benchmarks](https://parmanu.dev/benchmarks/).

### Aider polyglot

Aider polyglot, 45 exercises in six languages, graded by the benchmark's own tests in Docker. Every harness gets the same model, the same llama.cpp server and the same limits. Full method, every run and the interactive charts: [parmanu.dev/benchmarks/polyglot](https://parmanu.dev/benchmarks/polyglot/).

The 9B's 41 is the current configuration, tuned on these 45. In the one session where all five harnesses ran back to back it scored 35. On the 180 held-out exercises it was never tuned on, the 9B solves 150 (83%) and the 27B 96%.
