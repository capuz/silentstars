---
repo: "lthms/sidekick"
name: "sidekick"
description: "Drive Claude from your editor—you should never have left it to begin with"
readmeQualityOk: true
url: "https://github.com/lthms/sidekick"
language: "Emacs Lisp"
languages: ["Emacs Lisp", "Go"]
languagePcts: [46, 36]
stars: 9
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-06-25T09:19:52Z"
lastCommitAt: "2026-12-08T13:43:39Z"
status: "thriving"
tags: []
healthScore: 70
undervaluedScore: 16
maintainers: ["lthms", "sribst"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1280106557/1ae1698e-e380-4575-badc-d9e403641bee"
---

# Sidekick

Drive Claude Code from your editor. Sidekick is a small daemon that bridges
your editor and a `claude` session: you keep writing code, leave a request as a
comment, and Claude answers in place.

## Getting Started

```sh
go build -o sidekick .
./sidekick --port 8000   # or SIDEKICK_PORT
```

Each session is bootstrapped with a slash command that ships as a Claude Code
plugin, so install the marketplace once:

```
/plugin marketplace add lthms/sidekick
/plugin install emacs@sidekick    # or nvim@sidekick
```

Without it, `claude` never attaches to the daemon and `REQ:` comments are
silently ignored.

### Neovim

Install the Neovim plugin provided in this repository. For instance, with
[lazy.nvim](https://github.com/folke/lazy.nvim):

```lua
{
    "lthms/sidekick",
    lazy = false,
    opts = {},
}
```

After leaving a comment starting with `REQ:`, you can use `:SidekickNotify` to
nudge the background Claude session to read it. Sidekick exposes a MCP server
allowing it to interact with your editor (opening, reading, writing buffers,
etc.).

### Emacs

Install `emacs@sidekick` (see above), load the Emacs plugin (see
`emacs/sidekick.el`), then run `M-x sidekick-setup`.
