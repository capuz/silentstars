---
repo: "UnternAI/ZAIC2026-LifeMate"
name: "ZAIC2026-LifeMate"
description: "Zalo AI Challenge 2026 · LifeMate | Fusion-in-Thought by Team TrustedAI"
readmeQualityOk: true
url: "https://github.com/UnternAI/ZAIC2026-LifeMate"
homepage: "https://github.com/UnternAI/ZAIC2026-LifeMate/blob/main/docs/HISTORY.md"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["lifemate", "speech-recognition", "zaic"]
stars: 44
forks: 10
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 1
createdAt: "2026-12-15T07:53:12Z"
lastCommitAt: "2026-12-12T08:14:38Z"
lastReleaseAt: "2026-12-15T08:01:44Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 87
undervaluedScore: 39
maintainers: ["leduy-it", "nguyennc-ai"]
openGraphImageUrl: "https://opengraph.githubassets.com/389dfb5ef56c3afa12bc48f1f1e5c6932f1b5249749ed8f7e85a9340360e390d/UnternAI/ZAIC2026-LifeMate"
---

# ZAIC 2026 · LifeMate Winner Solution

**Fusion-in-Thought** · Team TrustedAI<br>
Nguyễn Chí Nguyện · Võ Hoàng Minh Trí · Nguyễn Trung Hậu · Lê Văn Duy

[Quick start](#quick-start) · [Models](https://github.com/UnternAI/ZAIC2026-LifeMate/blob/HEAD/docs/models/README.md) · [Architecture](https://github.com/UnternAI/ZAIC2026-LifeMate/blob/HEAD/docs/ARCHITECTURE.md) · [Training](https://github.com/UnternAI/ZAIC2026-LifeMate/blob/HEAD/training_code/README.md) · [Team history](https://github.com/UnternAI/ZAIC2026-LifeMate/blob/HEAD/docs/HISTORY.md)

Two speech recognisers can disagree about a name and still give a phone assistant enough information to act. In **Fusion-in-Thought**, a single 4B agent checks the two readings against the conversation and the tools installed on the phone. It decides which details are supported, which ones need a lookup and when to ask the user.

**82.76** on the Zalo AI Challenge 2026 LifeMate public leaderboard.

## Quick start

Use Python 3.12. Run the tests on CPU without a model, a token or a competition dataset.

```bash
git clone https://github.com/UnternAI/ZAIC2026-LifeMate.git
cd ZAIC2026-LifeMate
python -m unittest discover -s tests
```
