---
repo: "Lodactio/chub-ai-gems"
name: "chub-ai-gems"
description: "A discovery engine for Chub.ai character cards that surfaces hidden gems using engagement-quality scoring instead of raw popularity."
readmeQualityOk: true
url: "https://github.com/Lodactio/chub-ai-gems"
language: "Python"
languages: ["Python"]
languagePcts: [73]
stars: 20
forks: 7
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-06-05T14:20:01Z"
lastCommitAt: "2026-12-05T19:42:04Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 75
undervaluedScore: 40
maintainers: ["Lodactio", "claude", "Reithan"]
openGraphImageUrl: "https://opengraph.githubassets.com/9a0ec18762307ac2c77862cf020724057f9d12a35e13cf2f116943127324dd9b/Lodactio/chub-ai-gems"
---

# 💎 Chub AI Gems

A discovery engine for [Chub.ai](https://chub.ai) character cards that surfaces hidden gems using engagement-quality scoring instead of raw popularity.

## The Problem

Chub's default search ranks by popularity — favorites, downloads, clicks. This creates a rich-get-richer effect where viral cards with shallow engagement dominate, while deeply engaging cards with smaller audiences get buried.

## The Solution

Gems scores every card using two behavioral signals:

- **🔵 Depth** — average messages per chat (do people actually talk to this character?)
- **🩷 Conversion** — favorite-to-exposure ratio (do people who try it love it enough to come back?)

These are combined into a single **Gem Score**:

$$\text{Gem} = \left(\frac{\text{depth}}{\text{median depth}} + \frac{\text{conversion}}{\text{median conversion}}\right) \times \ln(\text{favorites} + 1)$$

The log-scaled favorites act as a confidence weight — a card needs *some* audience to rank, but doubling from 5,000 to 10,000 favorites matters far less than the quality signals.

Both signals use Bayesian smoothing to prevent small-sample cards from gaming the rankings:
