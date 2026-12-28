---
repo: "krapcys1-maker/adaptive-agent-memory-research"
name: "adaptive-agent-memory-research"
description: "Does memory help LLM agents? Controlled experiments on agent memory and past examples in ALFWorld, TextCraft and ScienceWorld (Qwen, Llama, Claude Haiku 5.5, gpt-6-luna) with placebo and no-memory controls. Open per-task data, negative results included, CPU-only replication tasks."
readmeQualityOk: true
url: "https://github.com/krapcys1-maker/adaptive-agent-memory-research"
homepage: "https://huggingface.co/datasets/aamr-lab/alfworld-memory-placebo"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai-agents", "llm", "agent-memory", "open-science", "reproducible-research", "benchmark", "information-retrieval", "llm-memory", "preregistration", "alfworld"]
stars: 10
forks: 14
openIssues: 32
closedIssues: 138
watchers: 1
contributors: 16
recentReleases: 10
createdAt: "2026-08-22T11:29:54Z"
lastCommitAt: "2026-12-28T14:29:17Z"
lastReleaseAt: "2026-12-22T13:13:48Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded", "release_machine", "community_hub", "fork_magnet"]
healthScore: 96
undervaluedScore: 73
maintainers: ["krapcys1-maker", "yisuanwang", "nia-bot-aamr[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1342745300/af3307aa-99f4-4a55-ac95-7796d563dedc"
fundingLinks: ["GITHUB:https://github.com/krapcys1-maker"]
discussionCount: 30
---

# Does memory help LLM agents?

**Adaptive Agent Memory Research** lets the same model play the same games with no memory, with neutral filler of about the same length (a placebo) and with solved examples from earlier games. Then we count wins. The games are household tasks in ALFWorld, crafting in TextCraft and science tasks in ScienceWorld. We publish the results game by game, also when memory does not help.

**The catch:** part of the gain is speed. With 50 steps instead of 20, the lead over no memory on the 285 games shrinks to 7 to 21 points. After 50 steps in the four new rooms, neither Qwen model showed a clear advantage over a short written rule (+5.7 and −4.5 points).

**New in December: how should a memory be written?** In each row a small model (Qwen3-4B) plays the same games, and only its memory changes.
