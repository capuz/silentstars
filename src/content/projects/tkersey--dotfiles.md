---
repo: "tkersey/dotfiles"
name: "dotfiles"
description: "public dot files"
readmeQualityOk: true
url: "https://github.com/tkersey/dotfiles"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [64, 21]
stars: 71
forks: 1
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2015-02-18T18:36:26Z"
lastCommitAt: "2026-12-21T13:41:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 89
undervaluedScore: 44
maintainers: ["tkersey"]
openGraphImageUrl: "https://opengraph.githubassets.com/9078ff7b7802b275cbc4d5b42cf997b0feb9a31c11359f5baccbfb28a558daae/tkersey/dotfiles"
---

### Installation ###
```
git clone https://github.com/tkersey/dotfiles.git ~/.dotfiles && cd ~/.dotfiles && ./install
```

### Ghostty

See [Ghostty configuration](https://github.com/tkersey/dotfiles/blob/HEAD/ghostty/README.md) for themes, agent-session shortcuts,
the one-time tip-cask migration, and local validation.

### Codex configuration

The shared Codex config is installed as a symlink:

| Repository file | Symlink |
| --- | --- |
| `codex/config.toml` | `/etc/codex/config.toml` |

The active user config (`$CODEX_HOME/config.toml`, normally
`~/.codex/config.toml`) remains a writable, machine-local file. It is not
installed or tracked by this repository.

Quit Codex/ChatGPT and running Codex CLI sessions and preserve any config edits
that should be kept. If an older installation linked the user config into the
repository, replace that symlink with a regular file preserving its contents
before updating your checkout. The installer no longer manages that destination.
Then update your checkout and run the existing installer as your normal user:

```sh
cd ~/.dotfiles
./install --symlink
```
