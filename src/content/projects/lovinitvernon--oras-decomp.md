---
repo: "lovinitvernon/oras-decomp"
name: "oras-decomp"
description: "A work-in-progress matching decomp of Omega Ruby and Alpha Sapphire for 3DS, rebuilt as C++ that compiles to the original bytes."
readmeQualityOk: true
url: "https://github.com/lovinitvernon/oras-decomp"
homepage: "https://lovinitvernon.github.io/oras-decomp/"
language: "C++"
languages: ["C++"]
languagePcts: [91]
topics: ["3ds", "cpp", "decompilation", "matching-decompilation", "alpha-sapphire", "arm", "armcc", "omega-ruby", "oras", "pokemon"]
stars: 6
forks: 1
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-12-07T20:21:35Z"
lastCommitAt: "2026-12-29T11:56:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 44
maintainers: ["lovinitvernon", "E-M-B-E-R"]
openGraphImageUrl: "https://opengraph.githubassets.com/15192fad46e0bb1aa2145ab2f342b51b50b6c6f884ba6a670803d7b7fe106626/lovinitvernon/oras-decomp"
---

# oras-decomp

**The code of Pokémon Alpha Sapphire and Omega Ruby, written again in C++, one function at a time.**

**[Live progress and leaderboard](https://lovinitvernon.github.io/oras-decomp/)** · **[How it works](https://lovinitvernon.github.io/oras-decomp/how.html)** · **[Join](https://lovinitvernon.github.io/oras-decomp/join.html)** · [Milestones](https://lovinitvernon.github.io/oras-decomp/milestones.html)

## What is this?

When a game is made, its source code is turned into machine code that only the console understands. This project goes the other way: we write C++ code that the same kind of compiler (ARM's, from that time) turns back into **exactly the same bytes** as the game. This is called a **matching decompilation**.

A computer checks every function, so there is no guessing: it matches or it does not. People, scripts and AI agents all write functions, and the same check judges them all. The goal is readable code that shows how the game really works.

> **Important**
>
> **This is not a game you can play.** It builds nothing playable, and it holds no game files. To take part you need your own copy of the game, dumped from your own 3DS.
