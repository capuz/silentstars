---
repo: "Spirizeon/rabidity"
name: "rabidity"
description: "Weaponize HF models for offensive security"
readmeQualityOk: true
url: "https://github.com/Spirizeon/rabidity"
language: "Python"
languages: ["Python"]
languagePcts: [74]
stars: 22
forks: 11
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-26T20:19:52Z"
lastCommitAt: "2026-11-29T12:27:18Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 23
maintainers: ["Spirizeon"]
openGraphImageUrl: "https://opengraph.githubassets.com/a5f3fdbe04ba89b586b6a36f086f95aaac91977e853b0d053b65376d0de39048/Spirizeon/rabidity"
---

# rabidity

### Weaponize HF models for offensive security

**Abliterate refusals**, then fine-tune for payload generation.<br>
Headless, reproducible, and driven by public red-team corpora.

-----

&nbsp;

> **Important**
>
> rabidity is a **dual-use research tool** for authorized red-team, detection-engineering,
> and model-safety experiments. Use it only on systems you own or are explicitly authorized
> to test. Generated payloads are unverified; never deploy them against third-party systems.
> See [Responsible use](#responsible-use).

## Turn an aligned model into a payload generator[^1]

rabidity is a command-line pipeline that:

1. **Downloads** public payload corpora (Atomic Red Team, ExploitDB) and converts them to prompt → payload pairs.
2. **Abliterates** a Hugging Face model with [Heretic](https://github.com/p-e-w/heretic) (`heretic-llm`), headlessly.
3. **Conditions** part of that corpus on a static-analysis CSV so the model learns to bind constraints to an artifact profile.
4. **Fine-tunes** the ablated model with LoRA SFT, computing loss on the payload only.
5. **Evaluates** completions for refusal leakage, code structure, and constraint adherence.
