---
repo: "Expertium/fsrs-rs-speed-autoresearch"
name: "fsrs-rs-speed-autoresearch"
description: "Speeding up FSRS-rs with Claude"
readmeQualityOk: true
url: "https://github.com/Expertium/fsrs-rs-speed-autoresearch"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [50, 50]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-27T13:47:54Z"
lastCommitAt: "2026-12-11T19:54:06Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 82
undervaluedScore: 47
maintainers: ["Expertium"]
openGraphImageUrl: "https://opengraph.githubassets.com/9365bbe099a6552fd8247712e91db7793a71e84968e554c3c09bd917ca8d3aeb/Expertium/fsrs-rs-speed-autoresearch"
---

# fsrs-rs-speed-autoresearch

An **autoresearch loop** that made [FSRS-rs](https://github.com/open-spaced-repetition/fsrs-rs) parameter optimization **about ×510 faster** with the training recipe frozen — same optimizer, same learning rate, epochs, batch size and seed — and **about ×1170 faster** once the optimizer's own hyperparameters were allowed to move. Accuracy stayed where it was. Now Anki users can spend less time watching the optimization progress bar and more time doing reviews.

An AI agent proposes a change, measures it under a strict protocol, and keeps it only if it clears both the speed and the accuracy bars. The FSRS-7 formulas themselves were never touched. A lot of these improvements have been merged into FSRS-rs ([PR #411](https://github.com/open-spaced-repetition/fsrs-rs/pull/411), [#419](https://github.com/open-spaced-repetition/fsrs-rs/pull/419)). Inspired by AlphaEvolve and [Andrej Karpathy's "autoresearch"](https://github.com/karpathy/autoresearch); see also [my other autoresearch repo](https://github.com/Expertium/fsrs-autoresearch) and an [LLM benchmark based on this repo](https://github.com/Expertium/fsrs-optimizer-bench).

Logarithmic Y axes:
