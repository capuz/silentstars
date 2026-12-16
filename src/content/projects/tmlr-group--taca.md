---
repo: "tmlr-group/TACA"
name: "TACA"
description: "[NeurIPS 2026] \"When Credit Turns Against Tools: Transition-Aware Credit Assignment in Agentic Reinforcement Learning\""
readmeQualityOk: true
url: "https://github.com/tmlr-group/TACA"
homepage: "https://arxiv.org/abs/2611.11330"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-30T12:22:39Z"
lastCommitAt: "2026-12-16T02:07:53Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 14
maintainers: ["AndrewZhou924", "X1angyuLu"]
openGraphImageUrl: "https://opengraph.githubassets.com/628212cdd723bc8da33c9872952736900dcb441aca5dc048fdb497c964c77c1e/tmlr-group/TACA"
---

Agentic reinforcement learning with verifiable rewards trains language models through multi-turn tool interactions, yet their reasoning performance and tool-calling ability can decline during training. We trace this degradation to three coupled mechanisms: (1) *tool-token imbalance* produces negative overall tool credit when incorrect trajectories contain more tool tokens per turn than correct ones; (2) *aggregation amplification* can further strengthen this negative signal as token-mean aggregation gives longer incorrect trajectories greater weight in policy updates; and (3) *failure-driven retries* prolong trajectories as models tend to call tools again after execution errors, extending potential negative credit to recovery attempts. To counter this suppression, we propose **Transition-Aware Credit Assignment (TACA)**, which targets the transition from reasoning to tool use through supervision of both call initiation and generation. Across models and tasks, TACA improves performance and sustains more reliable tool interaction during training, raising mean accuracy over MT-GRPO on six reasoning benchmarks by 4.61 percentage points for Qwen2.5-1.5B and 3.61 for Qwen2.5-3B.
