---
repo: "NathanielInman/dotfiles"
name: "dotfiles"
description: "Arch + Hyprland (Lua config) desktop: a waybar of small scripts, Neovim, zsh, and a one-reboot rebuild"
readmeQualityOk: true
url: "https://github.com/NathanielInman/dotfiles"
homepage: "http://nathanielinman.com"
language: "Shell"
languages: ["Shell", "Lua"]
languagePcts: [66, 22]
topics: ["vim", "zsh", "dotfiles", "archlinux", "neovim", "pragmatapro", "nordtheme", "nushell", "hyprland", "waybar"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2015-12-17T02:49:05Z"
lastCommitAt: "2026-12-03T02:57:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 80
undervaluedScore: 67
maintainers: ["NathanielInman"]
openGraphImageUrl: "https://opengraph.githubassets.com/c17363f9d5202a92c01680c9e6da5f70dddb609b7566fc5affdb9404a2ecda7d/NathanielInman/dotfiles"
---

# Arch + Hyprland dotfiles

My Arch Linux desktop: Hyprland, waybar, kitty, zsh and Neovim, and the programs I wrote to run the bar. Each tool is its own [GNU Stow](https://www.gnu.org/software/stow/) package, so you can take the bar or the editor and leave the rest. The configs stay compact and commented; the bar is where the effort went.

- **Hyprland in Lua.** There is no `hyprland.conf`. Binds, rules, monitors and autostart are all [Lua files](https://github.com/NathanielInman/dotfiles/blob/HEAD/packages/hyprland/.config/hypr). 
- **A bar of real programs.** Eleven of the bar's seventeen widgets are apps with their own repos: a `bar` command that waybar runs, and a drawer or board that opens from the lamp. Ten are Rust and credential-broker (Signal Box) is Go, over 190,000 lines and 1700 tests between them. The rest are five shell scripts and do not disturb, small enough to drop into your own waybar, and the table says what each one needs.
