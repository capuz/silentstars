---
repo: "Randozart/briev-lang"
name: "briev-lang"
description: "Briev: a contract-enforced programming language and compiler. Verified state transitions, LLVM backend, reactive execution, multi-target codegen (native/embedded/GPU/hardware/web)."
readmeQualityOk: true
url: "https://github.com/Randozart/briev-lang"
language: "Rust"
languages: ["Rust"]
languagePcts: [76]
topics: ["compiler", "concurrency", "ffi", "formal-verification", "language-design", "llvm", "programming-language", "rust", "static-analysis", "systems-programming"]
stars: 42
forks: 4
openIssues: 12
closedIssues: 63
watchers: 2
contributors: 4
recentReleases: 2
createdAt: "2026-04-04T09:37:46Z"
lastCommitAt: "2026-12-14T10:03:59Z"
lastReleaseAt: "2026-11-29T14:15:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 47
maintainers: ["Randozart", "odecode"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a042d2d28093d4c0f7520282f2484890a7663a7a4c7b6e55a66a6d6aa83cc2d/Randozart/briev-lang"
discussionCount: 0
---

# Briev

Briev is a systems language for writing programs as state transitions. When I draw a flowchart, I usually know what has to be true to get from one box to the next. I wanted a way to put that knowledge in the program.

It’s pronounced *Brief*. That was the original name, but it turns out quite a few people had already had that idea.

## How Briev came about

The main sources of inspiration were Rust, by Graydon Hoare and the Rust community, and *Dialog*, by Linus Åkesson. I liked how much a strict compiler could catch just through good conventions. Dialog, in the tradition of Prolog, showed me something else: you could describe a world with predicates and give a player room to act in it. I wanted to see how far that idea would go in a systems language.

And the reactor loop? That was inspired by, well... React. You set up the first billiard ball, and based on the variables present describing the overall state, the rest of the balls predictably scatter. In Briev, one node can change the state that makes the next node eligible to fire.
