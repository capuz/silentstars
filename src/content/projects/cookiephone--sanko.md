---
repo: "cookiephone/sanko"
name: "sanko"
description: "A high-performance state-of-the-art solver for the game of Go under positional superko."
readmeQualityOk: true
url: "https://github.com/cookiephone/sanko"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-10-19T12:20:17Z"
lastCommitAt: "2026-12-18T08:51:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 33
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/d0864e4c60261bc7bd13b8862e17064efe6e750b3730f5028522d1eb8ace22a4/cookiephone/sanko"
---

# Sanko

Sanko solves Go on small rectangular boards under positional superko (PSK), the repetition rule of the Chinese rules, with area scoring and no suicide. It is the solver behind the paper *Solving Go under Positional Superko: Sound Proof Transfer and New Board Values* by Sami Kharma and Florian Schintke ([arXiv:2610.29414](https://arxiv.org/abs/2610.29414), see [Citation](#citation)).

## How It Works

Sanko is a parallel depth-first proof-number search (df-pn) over one shared lock-free table. Three parts keep it sound when legality depends on the whole game history:

- **Proof transfer.** A stored proof is reused on a new path unless a board that the proof's winner must create has already occurred there. The test is exact and runs in time linear in the path length.
- **Static knowledge.** Life and territory recognition (a variant of Benson's algorithm that holds under PSK play-out) and a solver for small closed regions.
- **Winner-side pruning.** A run may skip the conjectured winner's eye fills and moves inside its own territory. Such a run can only prove a win for that side.
