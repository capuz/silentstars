---
repo: "jstamagal/Strata-gfx1030"
name: "Strata-gfx1030"
description: "Strata on AMD RDNA2 (gfx1030 / Radeon PRO V620, RX 6000): RDNA2 kernels merged with upstream Niko1221/Strata"
readmeQualityOk: true
url: "https://github.com/jstamagal/Strata-gfx1030"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [46, 27]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 324
recentReleases: 0
createdAt: "2026-10-20T03:41:07Z"
lastCommitAt: "2026-12-05T19:34:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 50
maintainers: ["Niko1221", "jstamagal"]
openGraphImageUrl: "https://opengraph.githubassets.com/46bcc5229c7d19ed443b97a1bd96583ffc2f3bf6f56de0298c5426503dd16601/jstamagal/Strata-gfx1030"
fundingLinks: ["GITHUB:https://github.com/Niko1221", "BUY_ME_A_COFFEE:https://buymeacoffee.com/strataengine"]
---

> **This is a fork of [Niko1221/Strata](https://github.com/Niko1221/Strata) for AMD's RDNA2 cards** (Radeon RX 6000 series,
> Radeon PRO V620: gfx1030 / gfx1031 / gfx1032). RDNA2 has no matrix cores, so upstream's fast paths for NVIDIA and for
> newer AMD cards do not reach it. Here the hot kernels are rewritten for what the chip has, and the engine turns them
> on by itself when it finds a gfx103x card: proven ones and, labelled as such, experimental ones.
>
> Measured on 2x Radeon PRO V620 (32 GB each), Ryzen 9 9950X, 92 GB RAM, Linux, against upstream with its two known
> RDNA2 switches set: prompts **1.7x to 2.2x** as fast (IQ3_S 16K-token prompt 1,472 -> 2,487 tokens/s; Q4_0 1,150 ->
> about 2,440), answers **about 1.5x** (IQ3_S 78 -> 121 tokens/s), copy-heavy answers such as file edits **2.6x**
> (123 -> 323 tokens/s).
>
> What is on by default, what is experimental, the settings and every number with how it was measured:
> **[docs/RDNA2.md](https://github.com/jstamagal/Strata-gfx1030/blob/HEAD/docs/RDNA2.md)**. Upstream pull requests carried here: [docs/UPSTREAM_PRS.md](https://github.com/jstamagal/Strata-gfx1030/blob/HEAD/docs/UPSTREAM_PRS.md).
