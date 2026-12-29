---
repo: "aster-ai-lab/aster"
name: "aster"
description: "Aster Meta Harness for RSI"
originalDescription: "Aster Meta Harness for RSI"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/aster-ai-lab/aster"
homepage: "https://aster-ai-lab.github.io/aster/"
language: "Rust"
languages: ["Rust"]
languagePcts: [81]
topics: ["coding-agent", "harness", "harness-framework", "meta-harness", "rsi", "evolve"]
stars: 13
forks: 2
openIssues: 15
closedIssues: 385
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-10-18T04:31:02Z"
lastCommitAt: "2026-12-29T17:05:55Z"
lastReleaseAt: "2026-11-08T04:47:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 60
maintainers: ["hikejs"]
openGraphImageUrl: "https://opengraph.githubassets.com/0a0f28d1bf2193a056c1a55f0b9558d14f9c4fca6acd0370763aa1bf3edae307/aster-ai-lab/aster"
---

LLMs are good at proposing plans, but safely carrying them out in practice (facing power loss and crashes, dangerous commands that must not be re-executed, asynchronous approval, file conflicts, large-scale concurrent scheduling, cost attribution, and after-the-fact forensics) requires a deterministic execution kernel (Harness).
Aster does not rely on volatile in-process memory to track progress. Instead, it uses an **append-only, verifiable Fact Log** to drive execution, recovery, and verification uniformly. The terminal, desktop, and embedded hosts share the same execution contract.

Enter a task in your project:

```text
Fix the boundary error in config parsing, and only modify related files.
After the changes are complete, run the relevant tests.
Finally, list the changes, verification results, and remaining open issues.
```
