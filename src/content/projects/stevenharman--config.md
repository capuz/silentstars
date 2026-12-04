---
repo: "stevenharman/config"
name: "config"
description: "holy cow, wholly config! Vim, Zshell, Ack, & the rest of my dot-files."
readmeQualityOk: true
url: "https://github.com/stevenharman/config"
language: "Vim Script"
languages: ["Vim Script"]
languagePcts: [69]
topics: ["dotfiles", "config", "bash", "zsh", "vim", "vimrc", "ack", "silver-searcher"]
stars: 22
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2011-02-28T17:03:33Z"
lastCommitAt: "2026-12-04T19:49:38Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 70
undervaluedScore: 45
maintainers: ["stevenharman"]
openGraphImageUrl: "https://opengraph.githubassets.com/a02cd8e4825c2fbe60a45e5660fbbf5033f6235ee3c2c87e02dca9ce625a8b45/stevenharman/config"
---

# My config files

## 🍎 New Mac

On a brand-new Mac, after creating your user, paste this into Terminal:

```bash
curl -fsSL https://raw.githubusercontent.com/stevenharman/config/main/bootstrap.sh | bash
```

It skips anything already done, and stops to ask for a few things along the way:

1. Whether to rename the Mac, and your password (`sudo`) if you do.
1. Whatever the Homebrew installer asks for.
1. Signing in to 1Password, then turning on **Settings → Developer → Use the SSH agent** and **Integrate with 1Password CLI**.
1. Signing in to the App Store, so App Store apps in the `Brewfile` can install.
1. Logging in to GitHub in the browser (`gh auth login`).

Along the way it creates this Mac's own GitHub SSH key in 1Password, named `GitHub [<Machine Name>]`, adds it to GitHub, and finishes with `rake install`.

At the end it helps add 1Password to Firefox, Chrome and Safari, and opens **System Settings → General → AutoFill & Passwords** so you can uncheck Apple's Passwords; setup already turns on 1Password there.

After that, apply new settings or apps by running `rake install` in this repo.
It only installs what's missing; upgrading is a separate, deliberate `brew upgrade`.
