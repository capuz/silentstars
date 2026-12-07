---
repo: "AlexsJones/narsil"
name: "narsil"
description: "An Agent Session Engine that keeps your agents working through crashes, reboots and closed terminals, on any model, with every step on record."
readmeQualityOk: true
url: "https://github.com/AlexsJones/narsil"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 37
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-26T19:01:32Z"
lastCommitAt: "2026-12-07T14:00:57Z"
lastReleaseAt: "2026-12-01T23:12:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 40
maintainers: ["AlexsJones"]
openGraphImageUrl: "https://opengraph.githubassets.com/080277bf341ecdd8361b6eca9af24f1dd642f8e7231c7deeba9ee2161b21f4b5/AlexsJones/narsil"
---

```sh
brew install AlexsJones/narsil/narsil && narsil setup
```

## Why use narsil?

- **Work survives the terminal.** A daemon owns the session, not the window. Close it, kill it
  mid-command, reboot: it picks up where it was. Goals run unattended, and say whether they have
  a finish line.
- **It remembers in files you can read.** What it knows and what it is doing are Markdown notes,
  in your Obsidian vault if you have one. Dead ends are written down so it doesn't repeat them.
- **You can see everything it did, and what it cost.** A trace of every step, and a receipt under
  every request: calls, tokens, how much was cached. Checked against what five providers report.
- **Any model, hosted or local.** Switch mid-task, including between providers. It will tell you
  which local model your machine can run an agent on.
- **Your organisation's own functionality, kept private.** A [pack](https://github.com/AlexsJones/narsil/blob/HEAD/docs/packs.md) is a private git
  repository that adds your own tools, slash commands and context to the same narsil everyone
  installs: `narsil pack add your-org/narsil-pack`.
