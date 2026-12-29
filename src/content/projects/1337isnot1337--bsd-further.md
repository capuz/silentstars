---
repo: "1337isnot1337/bsd-further"
name: "bsd-further"
description: "Shortening the Lean proof of weak BSD over the rationals from OpenAI Math result 386. Work in progress."
readmeQualityOk: true
url: "https://github.com/1337isnot1337/bsd-further"
language: "Lean"
languages: ["Lean"]
languagePcts: [99]
stars: 11
forks: 26
openIssues: 3
closedIssues: 12
watchers: 0
contributors: 25
recentReleases: 0
createdAt: "2026-12-20T03:28:39Z"
lastCommitAt: "2026-12-29T10:27:46Z"
status: "newborn"
tags: ["hidden_gem", "funded", "fork_magnet"]
healthScore: 94
undervaluedScore: 61
maintainers: ["1337isnot1337", "k-irona", "mackiannii"]
openGraphImageUrl: "https://opengraph.githubassets.com/5f1c820f499253802f9447ecc9f4b32a16fec36d8688bf471a43be9839d0790f/1337isnot1337/bsd-further"
fundingLinks: ["GITHUB:https://github.com/1337isnot1337"]
---

# bsd-further

**Our goal is to simplify the mathematics in OpenAI’s Lean proof of the weak Birch and Swinnerton-Dyer conjecture over ℚ.** We want readers to see why the proof works. A longer proof can be an improvement if it makes a key idea easier to follow.

Please avoid code golf. Keep helpful intermediate lemmas and explanations, even when a dense tactic sequence would take fewer lines.

[Try a first issue](https://github.com/1337isnot1337/bsd-further/issues?q=is%3Aissue%20state%3Aopen%20label%3A%22good%20first%20issue%22) · [Build one module](https://github.com/1337isnot1337/bsd-further/blob/HEAD/CONTRIBUTING.md#check-one-change) · [See open PRs](https://github.com/1337isnot1337/bsd-further/pulls)

Lean 4.34.1 checked `WeierstrassCurve.Affine.Rat.weakBSD` at <https://github.com/1337isnot1337/bsd-further/commit/e0017652982c188b9813a2fd03fe78b2be22aca6>. The theorem uses only `propext`, `Classical.choice` and `Quot.sound`. See [verification details](https://github.com/1337isnot1337/bsd-further/blob/main/STATUS.md#verification-boundary).
