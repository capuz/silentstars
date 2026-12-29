---
repo: "floatdrop/rex.nvim"
name: "rex.nvim"
description: "An IDE inside Rex: Neovim with a native project tree, splits, search and Git as Rex panes"
readmeQualityOk: true
url: "https://github.com/floatdrop/rex.nvim"
language: "Lua"
languages: ["Lua"]
languagePcts: [100]
topics: ["code-review", "coding-agents", "ide", "lua", "neovim", "nvim", "rex", "rex-plugin", "rex-terminal", "superlogical"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-28T10:10:40Z"
lastCommitAt: "2026-12-29T10:27:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 24
maintainers: ["floatdrop"]
openGraphImageUrl: "https://opengraph.githubassets.com/42a10153d4da6ca3a5824abd65004f0a613aa3610b2c6ad33719ccd65005c3e7/floatdrop/rex.nvim"
---

# rex.nvim

An IDE that runs inside [Rex](https://www.superlogical.com/rex/). Neovim edits the text, and the file tree, splits, tabs, search popups and terminals are all Rex panes.

- **Every split is a Rex pane.** `:vsplit`, `:help` and `:tabedit` open Rex panes and tabs, also when a plugin calls them.
- **[Neo-tree](https://github.com/nvim-neo-tree/neo-tree.nvim) runs in a tiled pane.** Browse and manage files without leaving Neovim. Open files and search results in the active editor split.
- **Restarts lose nothing.** Unsaved text and undo history survive a restart of the plugin or the Rex server.
- **It looks like Rex.** Colors come from your Rex theme and change with it, also between light and dark. Titles of panes show an icon for the type of file.
- **It comes configured.** Search, completion, language servers, formatting and git work right away. Your own `~/.config/nvim` is neither read nor changed.

| Search in the project | Git with lazygit |
| --- | --- |
|  |  |

*These are real panes, captured with `rex capture` and drawn without the app's window.*

## Install

You need Neovim 0.12 or 0.13, `git`, `rg` and Rex Server 1.1.0-preview.4 or later.
