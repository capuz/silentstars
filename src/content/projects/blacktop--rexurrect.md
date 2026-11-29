---
repo: "blacktop/rexurrect"
name: "rexurrect"
description: "Restart Rex sessions after a reboot"
readmeQualityOk: true
url: "https://github.com/blacktop/rexurrect"
language: "Go"
languages: ["Go"]
languagePcts: [96]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-10-15T23:56:56Z"
lastCommitAt: "2026-11-29T12:21:49Z"
lastReleaseAt: "2026-11-19T05:09:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 55
maintainers: ["blacktop", "tahsinrahman"]
openGraphImageUrl: "https://opengraph.githubassets.com/b74e199c4a223c23f734466384715f827368d84ac5adffe8aa63db242c87588b/blacktop/rexurrect"
---

rexurrect restores local Rex sessions after a server restart or Mac reboot,
including tabs, splits, and working directories. The optional agent plugin also
resumes registered Claude Code, Codex, and Antigravity CLI conversations.

The project is experimental. Terminals without an agent receipt come back as
ordinary shells. With the optional shell hook, the command a pane was running
is typed back at its prompt (never run); with `--scrollback`, its earlier
output is replayed above the prompt.

## Install

With Rex running on macOS:

```sh
brew install --cask blacktop/tap/rexurrect
rexurrect agent install --server "unix://$HOME/Library/Application Support/rex/server.sock" --state-dir "$HOME/Library/Application Support/rexurrect"
rexurrect agent status
```

The LaunchAgent saves changed sessions every minute and responds when the Rex
socket appears or disappears. After a server restart, it restores the saved
sessions and starts saving again. Snapshots live in
`~/Library/Application Support/rexurrect`; the current and last-known-good
generations are retained.
