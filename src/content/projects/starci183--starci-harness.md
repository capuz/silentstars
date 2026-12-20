---
repo: "starci183/starci-harness"
name: "starci-harness"
description: "Contracts, clean verify and routing for AI coding agents: the agent that does the work never judges it."
readmeQualityOk: true
url: "https://github.com/starci183/starci-harness"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["ai-agents", "code-quality", "harness", "llm", "typescript"]
stars: 19
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-10-26T15:51:05Z"
lastCommitAt: "2026-12-20T14:53:11Z"
lastReleaseAt: "2026-10-28T18:50:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 44
maintainers: ["starci183"]
openGraphImageUrl: "https://opengraph.githubassets.com/b93ac881ae8d03af55faafab3bdc6511b552017faf0cb17fe6dc94e39b85c3fc/starci183/starci-harness"
---

# StarCi harness

AI agents write code fast and check it badly. The StarCi harness gives every piece of agent work a contract of
machine checks, verifies the result itself on a clean checkout, and only then commits it. The agent that does the work
never judges it. It is one command line, `starci`, that records every task and workflow in SQLite ledgers outside
your repositories, dispatches the work to agent seats or to the chat agent in front of you, and carries the contexts
(how StarCi app code and UI are written) that every brief and `contexts search` read.

This repository is public: it tracks no secret, and CI reads its tokens from GitHub secrets only.

Agents start at [contexts/README.md](https://github.com/starci183/starci-harness/blob/HEAD/contexts/README.md), the load order; the harness roles and open questions are in
[contexts/harness/roles.md](https://github.com/starci183/starci-harness/blob/HEAD/contexts/harness/roles.md) and [questions.md](https://github.com/starci183/starci-harness/blob/HEAD/contexts/harness/questions.md), and the rules for changing this repository are in [CONTRIBUTING.md](https://github.com/starci183/starci-harness/blob/HEAD/CONTRIBUTING.md).
