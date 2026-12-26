---
repo: "mkoppmann/eselsohr"
name: "eselsohr"
description: "Eselsohr is a self-hostable bookmark manager for storing web articles."
readmeQualityOk: true
url: "https://github.com/mkoppmann/eselsohr"
language: "Haskell"
languages: ["Haskell"]
languagePcts: [91]
topics: ["haskell", "self-hosted", "ocap", "object-capabilities", "hacktoberfest", "bookmark", "three-layer-cake", "webkey", "principle-of-least-privilege", "principle-of-least-authority"]
stars: 10
forks: 3
openIssues: 11
closedIssues: 35
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2021-09-24T23:17:13Z"
lastCommitAt: "2026-12-26T19:55:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "under_pressure"]
healthScore: 95
undervaluedScore: 73
maintainers: ["mkoppmann"]
openGraphImageUrl: "https://opengraph.githubassets.com/9df89c0a7f89ea4a326b26c15ebd10ee5c810719718febc9c828498ac0160c99/mkoppmann/eselsohr"
discussionCount: 0
---

# Eselsohr

Eselsohr is a self-hostable bookmark manager for storing web articles.
Read them later or share access to your collection.
It’s still in an early stage of development and not ready for production.

There are no user accounts: whoever has a link has its access.
The owner URL of a collection allows everything, so keep it as safe as a password.
With it, you can create links that allow less, for example only reading for a week, and revoke them again.

These screenshots show the page of an owner, the form for a new link, and what this link opens on a phone with dark colors:

This page describes Eselsohr 2, a rewrite that can’t open the collections of version 1.
[Version 1](https://github.com/mkoppmann/eselsohr/tree/0ea57063ffea77251e83331b81a1fe87cf4294f0) shows the code base before LLMs touched it.

## Try Eselsohr

If you have [Nix installed](https://nixos.org/download.html) with [Flakes support](https://nixos.wiki/wiki/Flakes), these commands start Eselsohr on your own machine:
