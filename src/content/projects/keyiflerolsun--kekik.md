---
repo: "keyiflerolsun/Kekik"
name: "Kekik"
description: "İşlerimizi kolaylaştıracak fonksiyonların el altında durduğu kütüphane.."
readmeQualityOk: true
url: "https://github.com/keyiflerolsun/Kekik"
homepage: "https://pypi.org/project/Kekik/"
language: "Python"
languages: ["Python"]
languagePcts: [96]
stars: 20
forks: 7
openIssues: 0
closedIssues: 4
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2022-03-13T03:53:27Z"
lastCommitAt: "2026-12-12T18:49:42Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 42
maintainers: ["keyiflerolsun"]
openGraphImageUrl: "https://opengraph.githubassets.com/f5bc9f3ef963049a8644783eb3a8c1549c3ad1deeff22c587c8b15cdc04114a4/keyiflerolsun/Kekik"
fundingLinks: ["GITHUB:https://github.com/keyiflerolsun", "BUY_ME_A_COFFEE:https://buymeacoffee.com/keyiflerolsun", "CUSTOM:https://keyiflerolsun.tr/Kahve"]
---

# <img src="https://www.akashtrehan.com/assets/images/emoji/terminal.png" height="42" align="center"> Kekik

*İşlerimizi kolaylaştıracak fonksiyonların el altında durduğu kütüphane..*

## 🚀 Kurulum

```bash
# Projeye eklemek
uv add Kekik

# Güncellemek
uv lock --upgrade-package Kekik && uv sync

# Araç olarak (domain2ip)
uv tool install "Kekik[ag]"
```

Çekirdek bağımlılık yalnız `rich`'tir: kök (`import Kekik`), `Kekik.konsol` ve `Kekik.paket` başka paket istemez. Ek bağımlılık
isteyen modül kendi yoluyla içe aktarılır, eki kurulur (`uv add "Kekik[cache,ag]"`):
