---
repo: "keyiflerolsun/Kekik"
name: "Kekik"
description: "İşlerimizi kolaylaştıracak fonksiyonların el altında durduğu kütüphane.."
readmeQualityOk: true
url: "https://github.com/keyiflerolsun/Kekik"
homepage: "https://pypi.org/project/Kekik/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 20
forks: 7
openIssues: 0
closedIssues: 4
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2022-03-13T03:53:27Z"
lastCommitAt: "2026-12-07T10:30:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 77
undervaluedScore: 47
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
uv tool install Kekik
```

**Sürüm sözü:** 2.x boyunca `Kekik.konsol` ve `Kekik.paket` imzaları ile `konsol.jsonl` şeması değişmez; testleri yayından önce
koşar. 3.0.0'da eski `Kekik.cli` kalkar ve çekirdek bağımlılık `rich`'e iner (öteki paketler `Kekik[tam]` ekine geçer). Sürüm
sabitlemeyen uygulama kullandığı paketleri (redis, requests …) kendi bağımlılığına yazar.

## <img src="https://i.imgur.com/ETZ1ABF.png" height="24" align="center"> Kullanım

### **[slugify](https://github.com/keyiflerolsun/Kekik/blob/main/Kekik/slugify.py)**
```python
from Kekik import slugify

print(slugify("Ömer Faruk Sancak"))

# » omer-faruk-sancak
```

### **[unicode_tr](https://github.com/keyiflerolsun/Kekik/blob/main/Kekik/unicode_tr.py)**
```python
from Kekik import unicode_tr

print(unicode_tr(u"izmir istanbul").title())

# » İzmir İstanbul
```
