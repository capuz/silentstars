---
repo: "nathaneltitane/terminal"
name: "terminal"
description: "Terminal: shell scripts, templates, dotfiles and utilities."
readmeQualityOk: true
url: "https://github.com/nathaneltitane/terminal"
language: "Shell"
languages: ["Shell"]
languagePcts: [86]
topics: ["linux", "bash", "utility", "terminal", "termux", "shell", "kde", "xfce", "script", "proot"]
stars: 15
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2020-06-08T15:35:46Z"
lastCommitAt: "2026-12-04T19:58:46Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 80
undervaluedScore: 63
maintainers: ["nathaneltitane"]
openGraphImageUrl: "https://opengraph.githubassets.com/39a491b5ba6b23f8ebb454c69747e0d5660af66b4d218fb650b303d690f676c6/nathaneltitane/terminal"
---

---

Show your appreciation with a PayPal donation!

---

Useful? Star the repository - it helps others find it.

---

### Welcome to [Terminal](https://terminal.me)

The Terminal repository is a collection of shell scripts, templates, dotfiles and utilities to make your Linux based system experience a breeze!

---

### Note:

All packages available in this repository for Termux are directly sourced and uploaded from the official Termux GitHub repository.

Regular updates are applied, and their names are modified exclusively for ease of reference in the scripts and projects that utilize them.

---

### Uses:

The following projects incorporate Terminal files in their usage:

[[ Dextop // Project Page ]](https://github.com/nathaneltitane/dextop)

---

### Superuser:

The shell setup links the superuser's dotfiles (`.bashrc`, `.bash_aliases`, `.bash_functions` ...) to the user's files in `~/.local/bin`. Each file loads frobulator and the function files from the folder behind its link, so a root shell gets every function, alias and script of the user:

```
sudo -i
```

Aliases also work after `sudo` (`sudo <alias>`). Functions need a root shell - `sudo` only runs programs.
