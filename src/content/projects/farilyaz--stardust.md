---
repo: "farilyaz/Stardust"
name: "Stardust"
description: "Eating Torch In Breakfast, Stockfish For Lunch and Reckless For Dinner [Rated 3300 ELO]"
readmeQualityOk: true
url: "https://github.com/farilyaz/Stardust"
homepage: "https://stardustchess.online"
language: "Rust"
languages: ["Rust"]
languagePcts: [44]
topics: ["nnue", "rust", "chess", "chess-engines", "machine-learning"]
stars: 16
forks: 3
openIssues: 17
closedIssues: 7
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2026-10-08T16:52:32Z"
lastCommitAt: "2026-12-15T10:05:43Z"
lastReleaseAt: "2026-12-12T14:20:42Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 86
undervaluedScore: 44
maintainers: ["farilyaz", "flaviomartil", "alphan3231"]
openGraphImageUrl: "https://opengraph.githubassets.com/47c4fe330a18220bb7b5046231985b9528debbdf90c2b3fc7708d401415cbdd8/farilyaz/Stardust"
---

A chess engine written from scratch in Rust.<br>

---

One codebase builds two engines, so the project is never locked into one style of search:

| Engine | Pruning | For |
|:---|:---|:---|
| **Stardust** (`stardust`) | hand-written rules, tuned by self-play | speed: bullet, blitz, rating lists. The dependable one. |
| **StarWanderer** (`starwanderer`) | the hand-written rules **plus a learned move pruner** | the research engine. Experimental: so far it is weaker than Stardust. |

Both use **the evaluator**, a neural network (NNUE, 1024 neurons per side) that scores each position and estimates its own error. StarWanderer adds **the search-worthiness network**, the move pruner: it looks at the position after each candidate move and answers yes or no, is this move worth exploring? Moves it rejects are not searched at all; moves it keeps, including sacrifices the evaluator scores badly, get the full search. It learns from what a depth-16 search says about every legal move ([paper](https://github.com/farilyaz/Stardust/blob/HEAD/PAPER.md)). If the experiment fails, Stardust is unaffected.
