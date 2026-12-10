---
repo: "IcaropLira/HirakuSetupManager"
name: "HirakuSetupManager"
description: "Configuração Vim, Neovim, terminal e tmux Ícaro Lira"
readmeQualityOk: true
url: "https://github.com/IcaropLira/HirakuSetupManager"
language: "Vim Script"
languages: ["Vim Script", "Rust"]
languagePcts: [41, 31]
stars: 16
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-09-09T14:20:54Z"
lastCommitAt: "2026-12-10T14:55:35Z"
lastReleaseAt: "2026-11-18T11:17:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 46
maintainers: ["IcaropLira", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0425176949d9ff0e0728b78659ea745830e18f4c439962d5ae0dedb8194de762/IcaropLira/HirakuSetupManager"
---

# Hiraku Setup Manager

Instala e mantém o setup do Ícaro — **kitty, tmux, Vim/Neovim, o shell e utilitários**
(starship, eza, bat, zoxide, fzf, fastfetch, ripgrep, fd, lazygit, glow, btop, tldr, Node, JDK, Nerd Font) — num app
desktop que depois vira o hub de configuração.

## Instalar

Baixe o instalador do seu sistema na [última release](https://github.com/IcaropLira/HirakuSetupManager/releases/latest):

| Sistema | Arquivo |
|---|---|
| Ubuntu / Debian | `.deb` |
| Fedora | `.rpm` |
| Qualquer Linux | `.AppImage` |
| Linux sem sudo / sem FUSE (laboratório) | o instalador abaixo |
| Só o terminal, qualquer Linux x86_64 | `hiraku-linux-x86_64` |
| macOS | `.dmg` |
| Windows | `.msi` ou `-setup.exe` |

### Sem sudo e sem FUSE (PC de laboratório)

```sh
curl -fsSL https://github.com/IcaropLira/HirakuSetupManager/releases/latest/download/instalar-sem-sudo.sh | sh
```
