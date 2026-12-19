---
repo: "Kikobeats/dotfiles"
name: "dotfiles"
description: ".files, including ~/.osx — sensible hacker defaults for OS X"
readmeQualityOk: true
url: "https://github.com/Kikobeats/dotfiles"
language: "JavaScript"
languages: ["JavaScript", "Shell"]
languagePcts: [59, 27]
stars: 18
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 15
recentReleases: 0
createdAt: "2015-03-17T08:18:27Z"
lastCommitAt: "2026-12-19T16:48:04Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 96
undervaluedScore: 59
maintainers: ["Kikobeats"]
openGraphImageUrl: "https://opengraph.githubassets.com/e3fb0fd22e46dbc9b5201519ad1c5b19e9e0cdf48d920a9c30fcf7e57752b0fa/Kikobeats/dotfiles"
---

## Usage

```bash
git clone https://github.com/Kikobeats/dotfiles && cd dotfiles && ./sync.sh
./boostrap.sh
```

## Recording mode

Fish shows a grey inline autosuggestion after the cursor, which reads as noise
in a screen recording. Toggle it off before hitting record, back on after:

```fish
recording_on   # autosuggestions hidden
recording_off  # autosuggestions restored
```

The flag is a universal variable, so every open terminal changes at once and
the setting survives a restart. Run `./test/recording.sh` to verify.

## Loop review cleanup

`loop-review` keeps one worktree per pull request under
`~/.cache/loop-review/<host>/<repo>/<number>`, on a `loop-review/<number>`
branch, so the next run on that pull request reuses it. Once the pull request
is merged, the tree is dead weight:

```bash
loop-review-prune --dry-run   # list what would go
loop-review-prune             # remove merged trees and their branches
loop-review-prune --closed    # also remove pull requests closed without merging
```
