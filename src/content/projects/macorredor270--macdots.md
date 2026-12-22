---
repo: "macorredor270/MacDots"
name: "MacDots"
description: "Escritorio completo para Arch y CachyOS con Hyprland: barra propia, ajustes, chat de la comunidad e instalador en Rust."
readmeQualityOk: true
url: "https://github.com/macorredor270/MacDots"
homepage: "https://github.com/macorredor270/MacDots/blob/main/docs/GUIA.md"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [44, 31]
topics: ["arch-linux", "cachyos", "dotfiles", "hyprland", "kitty", "rofi", "starship", "waybar", "zsh"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-10-10T14:15:15Z"
lastCommitAt: "2026-12-22T12:53:14Z"
lastReleaseAt: "2026-12-15T21:02:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 58
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/12bbf4388d865998ea58bb0bf604e1a67f5ced03403ab4cdcc81722602024be0/macorredor270/MacDots"
---

# MacDots

**Un escritorio completo para Arch y CachyOS con Hyprland: se instala con una orden y se actualiza con un botón.**

La barra, los ajustes, el bloqueo y el resto de ventanas son [Quickshell](https://quickshell.org) (QML). Toda la lógica está en Rust.

## Instalar

```sh
git clone https://github.com/macorredor270/MacDots.git ~/MacDots
cd ~/MacDots && ./install.sh
```

Instala los paquetes, enlaza la configuración y prepara el arranque. Guarda antes una copia de lo que había, y repetirlo es seguro.

| Opción | Efecto |
|---|---|
| `--simular` | Enseña lo que haría, sin tocar nada |
| `--idioma=XX` | `es en pt fr de it ru pl tr zh ja ko`; por defecto, el del sistema |
| `--mantener-kde` | Conserva los paquetes de KDE Plasma |

Puedes clonarlo en cualquier carpeta. Si la mueves, ejecuta `./install.sh` desde el sitio nuevo.

**Actualizar:** con el botón de la barra o escribiendo `actualizar` en una terminal.
**Volver atrás:** `mac restaurar` recupera el escritorio que tenías antes.
