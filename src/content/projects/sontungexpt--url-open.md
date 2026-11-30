---
repo: "sontungexpt/url-open"
name: "url-open"
description: "Minimal plugin allow you to open url under cursor in neovim without netrw with default browser of your system and highlight url"
readmeQualityOk: true
url: "https://github.com/sontungexpt/url-open"
language: "Lua"
languages: ["Lua"]
languagePcts: [100]
topics: ["gx", "lua", "neovim", "neovim-plugin", "nvim", "open-url", "plugin", "url", "link", "link-highlighting"]
stars: 109
forks: 12
openIssues: 1
closedIssues: 18
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2023-08-19T14:23:58Z"
lastCommitAt: "2026-11-30T12:35:48Z"
lastReleaseAt: "2023-09-17T11:09:19Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 40
maintainers: ["sontungexpt"]
openGraphImageUrl: "https://opengraph.githubassets.com/9f21f3cbac86441fa9a038d93437b6deb32c9d9fad020a6c5768b7b116695b88/sontungexpt/url-open"
---

# url-open

Open URLs and local paths from Neovim without netrw. Put the cursor on a link and press `gx` (or a mapping of your own). `url-open` hands the link to `vim.ui.open`, so your system's default handler does the rest.

Easy to use, easy to configure, easy to extend.

## Preview

| Detect & highlight | Open under cursor |
| --- | --- |
|  |  |

https://github.com/user-attachments/assets/f57a29f2-2f32-4250-869a-de24b4311aad

## Features

- 🔗 **Highlights as you type** — see what the cursor would open before you press the key
- 🌐 **Deep URL detection** — schemes, `<...>` autolinks, Markdown links, and nested parentheses in any file
- 📦 **Package-aware** — GitHub, npm, Homebrew, Cargo, RubyGems, Docker, PyPI, Go, Composer, NuGet, Java, Kotlin, and Nix flake refs/packages
- 📁 **Local paths** — `~/file`, absolute, Windows drive/UNC, env-var, and relative paths
- 🎯 **Cursor control** — exact match or the familiar next-link-on-the-row behavior
- ⌨️ **Native `gx`** — created by default; disable it and bind your own if you prefer
- 🧩 **Custom parsers** — add your own ticket, issue, or docs links in one table entry
- ⚡ **Lazy by design** — parser modules are loaded only when…
