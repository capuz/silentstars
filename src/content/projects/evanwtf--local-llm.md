---
repo: "evanwtf/local-llm"
name: "local-llm"
description: "Which model + engine + agent harness runs a coding agent best on local hardware? Real-repo agent benchmarks, pass rates and wall time, measured on an M5 Max MacBook Pro and a two-node DGX Spark cluster. OpenCode is the primary harness."
readmeQualityOk: true
url: "https://github.com/evanwtf/local-llm"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["agentic-coding", "ai-agents", "apple-silicon", "benchmark", "coding-agent", "dgx-spark", "llama-cpp", "llm", "llm-inference", "local-llm"]
stars: 6
forks: 1
openIssues: 54
closedIssues: 648
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-08-15T15:56:55Z"
lastCommitAt: "2026-12-12T21:23:35Z"
lastReleaseAt: "2026-12-08T06:19:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 98
undervaluedScore: 64
maintainers: ["evandhoffman"]
openGraphImageUrl: "https://opengraph.githubassets.com/655cf8c04029af052561988b6a9848e6b13b111c867deee3fb9488259dd77511/evanwtf/local-llm"
---

# local-llm

Find and document the best **model + engine + harness** combination for running
a coding agent locally, judged on code quality, problem solving, and speed. The
answer is a combination, not a model: the same weights that are slowest under
one client are among the fastest under another, so every result names all three
axes. This is a benchmark harness and a body of measurements, not a product:
Python scripts run from a checkout, plus the `RESULTS.md` files they produce.

| axis | what it means | example |
|---|---|---|
| **model** | the weights, at a specific quantization | DeepSeek-V4.1-Flash-1017 EXL3 2.7 bpw |
| **engine** | what serves them | vLLM, llama.cpp, Ollama, mlx-serve, ds4 |
| **harness** | the agent that drives the loop | **OpenCode** (primary); Claude Code and Codex as references |

**Which model should I run?** See [RECOMMENDATIONS.md](https://github.com/evanwtf/local-llm/blob/HEAD/RECOMMENDATIONS.md): a
map to each machine's picks, the evidence behind them, and the commands.
