---
repo: "ChuaCheowHuan/gym-continuousDoubleAuction"
name: "gym-continuousDoubleAuction"
description: "A custom MARL (multi-agent reinforcement learning) environment where multiple agents trade against one another (self-play) in a zero-sum continuous double auction. Ray [RLlib] is used for training."
readmeQualityOk: true
url: "https://github.com/ChuaCheowHuan/gym-continuousDoubleAuction"
homepage: "https://chuacheowhuan.github.io"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["multi-agent-reinforcement-learning", "gym-environment", "limit-order-book", "high-frequency-trading", "ray", "rllib", "market-microstructure", "financial-engineering", "self-play", "double-auction"]
stars: 155
forks: 33
openIssues: 6
closedIssues: 240
watchers: 5
contributors: 3
recentReleases: 3
createdAt: "2019-07-20T14:53:16Z"
lastCommitAt: "2026-12-17T10:24:58Z"
lastReleaseAt: "2026-10-23T05:28:31Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 99
undervaluedScore: 51
maintainers: ["ChuaCheowHuan", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/65bfba67e4308c8ca0f2a2c461b4477dc66832c53840aa415a5d86d253f5ddf0/ChuaCheowHuan/gym-continuousDoubleAuction"
---

# gym-continuousDoubleAuction

A multi-agent reinforcement learning environment built around a simulated stock exchange: a
continuous double auction with a price-time priority limit order book. Agents are traders who
place market, limit, modify and cancel orders against each other. By default all liquidity, every
price and every profit come from the agents themselves. The `exogenous` key adds a hidden
fundamental value, traders who do not learn and a replayed order book
([docs/31](https://github.com/ChuaCheowHuan/gym-continuousDoubleAuction/blob/HEAD/docs/31_exogenous_market.md)).

The environment is a Gymnasium / Ray RLlib `MultiAgentEnv`. It comes with a league-based
self-play training pipeline on RLlib 2.57's new API stack: PPO by default, with APPO, IMPALA and a
hybrid-action SAC on the algorithm menu ([docs/32](https://github.com/ChuaCheowHuan/gym-continuousDoubleAuction/blob/HEAD/docs/32_algorithms.md)).

> **Research only.** This repository is not meant for real trading in any form. See the
> [disclaimer](#disclaimer).

---
