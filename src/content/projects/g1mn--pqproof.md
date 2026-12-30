---
repo: "g1mn/pqproof"
name: "pqproof"
description: "Finds the classical public-key crypto left in your code (a CBOM, offline, code never run) and checks that a post-quantum migration is finished, with evidence anyone can recompute. Also matches KpqC implementations against reference KATs."
readmeQualityOk: true
url: "https://github.com/g1mn/pqproof"
homepage: "https://g1mn.github.io/pqproof/"
language: "Python"
languages: ["Python"]
languagePcts: [68]
topics: ["cbom", "cryptography", "kpqc", "migration", "ml-dsa", "ml-kem", "post-quantum", "post-quantum-cryptography", "pqc", "security-audit"]
stars: 11
forks: 3
openIssues: 6
closedIssues: 14
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-11-18T02:24:34Z"
lastCommitAt: "2026-12-30T11:05:15Z"
lastReleaseAt: "2026-12-28T19:24:05Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 60
maintainers: ["g1mn", "dependabot[bot]", "Beehtrix"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1462217001/4f21c155-26ed-4cc1-b3ec-30501aac3ba2"
discussionCount: 2
---

Offline static analysis. Your code is not run or sent anywhere, and no AI model takes part in the verdict.

```bash
uvx pqproof inventory .                      # with uv, no install, at the top of your repository
pip install pqproof && pqproof inventory .   # the same with pip
```

| When | Command | What you get |
|---|---|---|
| Before a migration | `pqproof inventory .` | where classical public-key crypto is used, as a CBOM (CSV and CycloneDX 1.7), no verdict |
| After it | `pqproof before/ after/` | one verdict from the same rules on both trees, and evidence anyone can recompute |
| In CI | `pqproof check .` | a verdict on the tree as it is now, so classical crypto does not come back unnoticed |

**It misses some.** On 459 files that use classical public-key crypto, from 51 public repositories it had not seen before, 0.18.0 missed 42 (9.2%, or 16.6% when files are weighted by how they were sampled) and 23 with `ASK=1` (5.0%, weighted 11.5%). The target set before measuring is 2%. When nothing is found, still check production settings and vendor components.
