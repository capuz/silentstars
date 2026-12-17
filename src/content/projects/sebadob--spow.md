---
repo: "sebadob/spow"
name: "spow"
description: "Proof of Work for the Server and Client + WASM"
readmeQualityOk: true
url: "https://github.com/sebadob/spow"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [54, 37]
topics: ["hashcat", "proof-of-work", "rust", "wasm"]
stars: 46
forks: 3
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 2
recentReleases: 1
createdAt: "2023-12-19T10:58:23Z"
lastCommitAt: "2026-12-17T10:21:58Z"
lastReleaseAt: "2026-12-17T10:22:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 36
maintainers: ["sebadob"]
openGraphImageUrl: "https://opengraph.githubassets.com/cdedb3baa0cc306b1dd60a82613cd4cdbec724879532daf124bef34d8b131dda/sebadob/spow"
---

# spow - Proof of Work for Server and Client + WASM

## Why?

Everyone loves captchas, right? Well, not that much. They are absolutely annoying and often even
humans cannot solve them, because something is just on the edge or the server on the other side
simply thinks you're stupid and gives you another one. They provide an absolutely awful UX and the
only reason they exist is to prevent spammers.

A Proof of Work (`PoW`) solves kind of the same task, but without any real impact on the UX. It
works differently. Instead of making the user solve a puzzle, it makes your computer solve it for
you. The user has nothing else to do than wait a small amount of time until the work has been done
automatically.
