---
repo: "keyiflerolsun/.dotfiles"
name: ".dotfiles"
description: "/etc/keyiflerolsun"
readmeQualityOk: true
url: "https://github.com/keyiflerolsun/.dotfiles"
language: "Lua"
languages: ["Lua", "Python", "Shell"]
languagePcts: [30, 26, 24]
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2021-09-14T16:58:45Z"
lastCommitAt: "2026-12-22T20:13:42Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 89
undervaluedScore: 52
maintainers: ["keyiflerolsun", "ImgBotApp"]
openGraphImageUrl: "https://opengraph.githubassets.com/aaeb47ed62be36f5c42df61801a90dace969dfddf1c22b9fa076174cae862217/keyiflerolsun/.dotfiles"
---

# .dotfiles

Kabuk, masaüstü ve sunucu ayarlarım; her makinede aynı.

## Ne nerede

| Yer | Ne |
|---|---|
| `Sunucu.sh`, `CachyKDE.sh`, `WSL.sh`, `Termux.sh` | Sisteme göre ilk kurulum |
| `Kabuk.sh` | Yalnız zsh, tmux, Vim (kurulumlar da çağırır) |
| `KDE.sh` | Yalnız Kekik KDE: tema, yazı tipi, panel, kısayollar |
| `Esitle.sh` | Kurulu sunucuları depoyla eşitler; burada ve sunucularda eklentileri ve uv'yi günceller |
| [`.dots/`](https://github.com/keyiflerolsun/.dotfiles/blob/HEAD/.dots/README.md) | Ev dizinine giden ayarlar, betiklerin ortak çıktı stili (`.local/lib/KekikStil.sh`) |
| [`for_proxmox/`](https://github.com/keyiflerolsun/.dotfiles/blob/HEAD/for_proxmox/README.md) | Proxmox rehberi ve node betikleri |
| `tests/` | Betik testleri |

## Ne yapmak istiyorsan

Depo bilgisayardaysa `make` yaz: komutlar listelenir. Sıfır makinede:
