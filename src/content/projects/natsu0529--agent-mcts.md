---
repo: "natsu0529/agent-mcts"
name: "agent-mcts"
description: "Get more out of the coding model on your own GPU. Runs a local LLM (Ollama, llama.cpp, vLLM) on a task many times, scores every attempt on tests, and hands you the best: Monte Carlo Tree Search with a browser view. Also drives Claude Code."
readmeQualityOk: true
url: "https://github.com/natsu0529/agent-mcts"
homepage: "https://pypi.org/project/agent-mcts/"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["claude-code", "coding-agent", "llm", "mcts", "monte-carlo-tree-search", "test-time-search", "llama-cpp", "local-llm", "ollama", "self-hosted"]
stars: 19
forks: 4
openIssues: 4
closedIssues: 22
watchers: 0
contributors: 4
recentReleases: 6
createdAt: "2026-08-02T08:28:36Z"
lastCommitAt: "2026-12-27T10:35:33Z"
lastReleaseAt: "2026-12-12T09:08:09Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 55
maintainers: ["natsu0529", "dependabot[bot]", "daedalus-mb"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad826bfd78cbd9bdb03e63faa79ed898ec75a501f463aaa3ac97ac8b2b1ea50f/natsu0529/agent-mcts"
---

# agent-mcts 🌳

**Get more out of the coding model on your own GPU.**

A small local model rarely gets a task right on its first try. agent-mcts runs it on the same task several times, each attempt in its own git worktree, scores every attempt on your tests plus tests it writes from the task, revises the promising ones, and hands you the best. On `Qwen3.5-4B` (llama.cpp) that took the share of hidden tests passed from 15% to 32%, about what `Qwen3.5-9B` scores answering once; on the 9B, from 29% to 43% ([results](#does-it-help)). It does not stand in for a much bigger model: on the same 24 GB GPU, `Qwen3.5-27B` answering once scored 70%. If a bigger model fits, run that; the search gets more out of the model you can run. Everything stays on your machine: no API key, no per-token bill, and your code never leaves it.

```bash
uv tool install agent-mcts
llama-server -hf unsloth/Qwen3.5-9B-GGUF:Q4_K_M --no-mmproj -c 32768 -ngl 99 --port 11434 \
  --reasoning-budget 0 --temp 0.7 --top-p 0.8 --top-k 20 --min-p 0 --presence-penalty 1.5
cd your-project                   # in another terminal
agent-mcts ui                     # New run → watch the tree grow → Apply… the answer
```
