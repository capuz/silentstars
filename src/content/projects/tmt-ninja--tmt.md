---
repo: "tmt-ninja/tmt"
name: "tmt"
description: "Experimental project, vibe-coding entire agent orchestration stack"
readmeQualityOk: true
url: "https://github.com/tmt-ninja/tmt"
homepage: "https://tmt.ninja/tmt/blog/"
language: "Rust"
languages: ["Rust", "Go", "TypeScript"]
languagePcts: [43, 25, 25]
stars: 14
forks: 0
openIssues: 331
closedIssues: 3449
watchers: 0
contributors: 8
recentReleases: 2
createdAt: "2025-12-17T14:28:12Z"
lastCommitAt: "2026-12-14T08:48:43Z"
lastReleaseAt: "2026-09-29T12:46:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 73
maintainers: ["wkh237"]
openGraphImageUrl: "https://opengraph.githubassets.com/e82918cc544cfa6b8dec7f836ab4126b847b304f0dd43491cf45b37f6b687178/tmt-ninja/tmt"
---

# tmt

> **Work in progress.** tmt is an early alpha under active development.
> Commands, storage and extensions change often, and only the alpha upgrade
> channel is available today.

## The story

tmt began as a question: how far can you get building a product from documents
and specs alone? We put a team of agents on it. Leads, implementers, reviewers
and a night shift work around the clock from those documents, and the product
they build and iterate on is tmt itself.

What we want out of it is an agent team manager for one person: no friction,
and yours to host and scale.

What exists today is the core: a layer that abstracts the agent harness and the
terminal, so agents in Claude Code, Codex and others can reach each other
wherever they run. On top of it we are trying out new ways for agents to work
together: squads on a live board, message digests, and shared pages that people
and agents edit side by side. Expect those parts to change.

## Try it

Install on macOS or Linux:

```sh
curl -fsSL https://install.tmt.ninja | sh
```

If your network blocks `install.tmt.ninja`, install straight from GitHub. The
short address only redirects to this file:
