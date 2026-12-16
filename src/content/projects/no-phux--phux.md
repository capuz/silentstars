---
repo: "no-phux/phux"
name: "phux"
description: "work faster than thought"
readmeQualityOk: true
url: "https://github.com/no-phux/phux"
homepage: "https://phux.sh"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["libghostty", "rust", "terminal-multiplexer", "tmux", "ghostty", "agents", "mux", "ai-agents", "coding-agents", "remote"]
stars: 29
forks: 3
openIssues: 105
closedIssues: 401
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2026-05-25T15:29:31Z"
lastCommitAt: "2026-12-16T14:40:20Z"
lastReleaseAt: "2026-07-27T20:38:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 45
maintainers: ["jamesponwith"]
openGraphImageUrl: "https://opengraph.githubassets.com/81b2f45e00dc14e42d16814484e1bdcd8509bdfb22f6fb82a9bd4e39ce43b262/no-phux/phux"
discussionCount: 2
---

Oh good, another terminal multiplexer for agents.<br>
  This one gives a phux.

phux keeps your shells running in a background server, the way tmux does.
The server also knows which panes run a coding agent, and whether each one is
working, idle, or waiting on you. Everything the terminal UI does, a command
can do too, with JSON output and exit codes.

It runs on your machines. There is no account and no hosted service.

## Install

```sh
curl -fsSL https://phux.sh/install | sh
phux
```

`Ctrl-A` `d` detaches. Your shells keep running; `phux` brings you back to
them. Homebrew works too: `brew install no-phux/tap/phux`.

macOS on Apple silicon, Linux on x86_64 or arm64, and Windows through WSL 2.
[Every install option](https://github.com/no-phux/phux/blob/HEAD/docs/install.md), including the
[desktop app](https://github.com/no-phux/phux/blob/HEAD/clients/rune/README.md).

## One server, every screen

The server owns the terminals. Anything that connects is a client, and they
all show the same sessions at once. The capture at the top is the terminal
UI, which is `phux` in the terminal you already use. These are the others:
