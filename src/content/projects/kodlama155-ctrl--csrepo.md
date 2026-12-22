---
repo: "kodlama155-ctrl/csrepo"
name: "csrepo"
description: "CloudStream repo discovery and validation bot"
readmeQualityOk: true
url: "https://github.com/kodlama155-ctrl/csrepo"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-10-03T07:48:27Z"
lastCommitAt: "2026-12-22T10:35:59Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 51
maintainers: ["kodlama155-ctrl", "asabi155"]
openGraphImageUrl: "https://opengraph.githubassets.com/f80b95d530bdad0b766840e81c1ef2770d5e701909d87789bf30d5a2f5dbdaf9/kodlama155-ctrl/csrepo"
---

# csrepo
CloudStream repo discovery and validation bot

## Adım adım tarama

Komutları `csrepo` klasöründe çalıştırın. Her aşamanın sonucu yerelde saklanır.

| Komut | Yapılan iş |
|---|---|
| `python scanner/discover.py --stage 1` | Depoları bulur. |
| `python scanner/discover.py --stage 2` | Bulunan depoları inceler; aynı anda en fazla 4 depo. |
| `python scanner/discover.py --stage 3` | Eklenti dosyalarını ve kaynak sitelere erişimi kontrol eder. |
| `python scanner/discover.py --stage 4` | Kontrol edilmiş sonuçlarla yereldeki ana listeyi günceller. |
| `python scanner/discover.py --status` | Kayıtlı aşamaları, tarihlerini ve sürelerini gösterir. |

İlk üç aşama ana listeyi değiştirmez. Örneğin, eklenti kontrolünü tekrar denemek
için yalnızca `--stage 3` çalıştırın; sonucu listeye almak için ardından `--stage 4`
çalıştırın. Aşama 3 video oynatmaz; dosya ve site erişimi kontrolü yapar.
