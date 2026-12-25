---
repo: "philzook58/knuckledragger"
name: "knuckledragger"
description: "A Simpler Proof Assistant"
readmeQualityOk: true
url: "https://github.com/philzook58/knuckledragger"
homepage: "https://www.kdrag.com"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["logic", "theorem-proving", "proof-assistant", "python"]
stars: 186
forks: 9
openIssues: 63
closedIssues: 12
watchers: 5
contributors: 4
recentReleases: 2
createdAt: "2022-11-08T23:19:13Z"
lastCommitAt: "2026-12-25T03:54:23Z"
lastReleaseAt: "2026-12-06T21:23:01Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 76
undervaluedScore: 39
maintainers: ["philzook58"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/563586980/51f5fa93-61d4-4fc5-b426-652bab037b66"
fundingLinks: ["GITHUB:https://github.com/philzook58"]
discussionCount: 0
---

# Knuckledragger

Knuckledragger ([git repo](https://github.com/philzook58/knuckledragger)) is a down to earth, highly automated interactive proof assistant in python. The goal is to support applications like software/hardware verification, calculus, equational reasoning, and numerical bounds. 

It is shallowly built around z3py and the logic supported is monomorphic higher order logic. The logic is literally z3's flavor of SMTLIB.

Let's get real. Since starting Knuckledragger in early 2024, AI has completely changed the equation. You can vibe prove if you want to. Knuckledragger is perfectly capable of being used like that. It is essentially trivial to prompt your way into what would have previously been considered notable proof developments. As examples, see `kdrag.contrib.analysis` and `kdrag.contrib.zf`. 

I consider the familiarity and syntactic inflexibility of python (for specs and proofs), the high z3 automation, and the relative simplicity of the logic to be strengths when one is examining AI output.
