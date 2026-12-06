---
repo: "xeind/rex-fingers"
name: "rex-fingers"
description: "Letter hints over paths, URLs, and hashes on a Rex pane. A tmux-fingers port."
readmeQualityOk: true
url: "https://github.com/xeind/rex-fingers"
language: "Go"
languages: ["Go", "Lua", "Shell"]
languagePcts: [48, 26, 26]
topics: ["clipboard", "golang", "hints", "keyboard-shortcuts", "lua", "macos", "productivity", "rex", "rex-plugin", "superlogical"]
stars: 12
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-11-05T13:56:28Z"
lastCommitAt: "2026-12-06T12:20:22Z"
lastReleaseAt: "2026-12-06T12:21:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 57
maintainers: ["xeind"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1447066849/0a57bb72-29d4-4273-9715-160ebcbdfaf6"
---

# rex-fingers

Short arms, long reach.

Letter hints over the paths, URLs, and hashes in a
[Rex](https://www.superlogical.com/rex) pane. Type a hint and the match
goes to the clipboard. A port of
[tmux-fingers](https://github.com/Morantron/tmux-fingers).

## Copy to agent

The short way: paste this into your coding agent.

```text
Install rex-fingers for me in Rex.
Read the section "Install it for a user" in
https://raw.githubusercontent.com/xeind/rex-fingers/main/AGENTS.md
and follow it.
In setup, give binary as an absolute path.
Run rex config check. Then ask me before you reload my config.
Report which keys you bound: alt+f and alt+shift+f.
```

## Install by hand

On a Mac, with Rex installed. Run the commands in a Rex pane, where
`rex` is on the `PATH`.

1. Fetch the plugin and its program:

   ```sh
   sh -c 'script=$(curl -fsSL https://raw.githubusercontent.com/xeind/rex-fingers/main/scripts/install.sh) && sh -c "$script"'
   ```
