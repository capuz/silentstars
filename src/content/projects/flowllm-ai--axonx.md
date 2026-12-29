---
repo: "FlowLLM-AI/AxonX"
name: "AxonX"
description: "Run reproducible quantitative research in Python. Trace each step of an Alpha158 backtest and inspect published results in a read-only Studio."
readmeQualityOk: true
url: "https://github.com/FlowLLM-AI/AxonX"
homepage: "https://flowllm-ai.github.io/AxonX/"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [59, 23]
topics: ["backtesting", "plugins", "quantitative-research", "quantitative-finance", "factor-research", "alpha158", "lightgbm", "polars", "python", "reproducible-research"]
stars: 7
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-04T14:26:42Z"
lastCommitAt: "2026-12-29T17:05:24Z"
lastReleaseAt: "2026-10-31T14:55:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 40
maintainers: ["jinliyl"]
openGraphImageUrl: "https://opengraph.githubassets.com/47ca0d07a18514a409b10c5e2a8e8d6b97f20bcb981f87f738c9b394fb11a86f/FlowLLM-AI/AxonX"
discussionCount: 0
---

## 💡 What is AxonX?

A backtest produced a promising curve. Which market snapshot, model and stock ranking generated it?

**AxonX** runs quantitative research with local tasks. Each stage saves its inputs, reports and artifacts in a workspace. Open the **read-only Studio** to trace a published account back to the run that produced it. The included A158 strategy computes 158 features, trains LightGBM and ranks stocks for a backtest.

## ✨ Why use AxonX?

| Research question | What to do in AxonX |
| --- | --- |
| What changed between runs? | Compare holdings, orders and net value in Studio, then follow execution IDs to the saved inputs. |
| What happens if I hold 20 stocks instead of 10? | Keep the batch and model fixed. Reuse the saved ranking and rerun only the backtest with a different `tops` list. |
| Can I use my own strategy? | Register a task and report a curve or table through the same interface as A158. Studio can display it without a custom page. |

## 🚀 Quick start

Use Python 3.12+ on Linux or macOS, or WSL on Windows. You can start Studio and check the connection without market data.

### 1. Install AxonX

Choose one method in terminal A.

**Install from PyPI**
