---
repo: "mnmn-f/Out-of-Sight-LatentAttack"
name: "Out-of-Sight-LatentAttack"
description: "EMNLP 26 | Out of Sight, Not Out of Mind: Unveiling Latent Attack in Latent-based Multi-Agent Systems"
readmeQualityOk: true
url: "https://github.com/mnmn-f/Out-of-Sight-LatentAttack"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-05-20T11:56:17Z"
lastCommitAt: "2026-12-03T02:59:24Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 20
maintainers: ["NoWall-572", "mnmn-f"]
openGraphImageUrl: "https://opengraph.githubassets.com/ddbaae51d0de06a340ec50c715484e4afa93cde1191fdd83350a994b2fa4906c/mnmn-f/Out-of-Sight-LatentAttack"
---

🏫 <sup>1</sup> Southeast University &nbsp;·&nbsp; 🏛️ <sup>2</sup> Peking University<br>

👁️‍🗨️ 💭 **Can an attack change an answer when the agents see a clean prompt?** In LatentMAS, one agent can pass its working memory to the next through a key–value (KV) cache. We compared clean and attacked reference runs to identify patterns in the agents’ latent states. When we reintroduced one of these patterns during a run with clean prompts, the system could repeat the same reasoning error it made under the text attack.

## 📊 Results 🧪 📈

🧠 We compared two places where the same four-agent **Qwen3-4B** system carries information. The planner’s hidden state captures work inside one agent. Its outgoing KV cache carries that work to the critic. The chart shows the paper’s selected PCA configuration for each site and task, alongside clean performance. [📖 Table 1 in the paper](https://aclanthology.org/2026.emnlp-main.2093.pdf#page=6)

🔍 The handoff condition scored below the clean baseline on all three tasks. The planner’s local state showed a different pattern on HumanEval+, where functional correctness rose from **60.4% to 64.0%**.
