---
repo: "syhgorath/keylab"
name: "keylab"
description: "Modular macOS SSH launcher you carry on a USB drive. Keychain-backed passphrases, no secrets on disk."
readmeQualityOk: true
url: "https://github.com/syhgorath/keylab"
language: "Go"
languages: ["Go", "JavaScript"]
languagePcts: [63, 30]
topics: ["cybersecurity", "cybersecurity-tools", "devsecops", "infrastructure", "linux-hardening", "security-hardening", "server-management-tools", "server-security", "sysadmin-tools", "zero-trust-architecture"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 2
recentReleases: 10
createdAt: "2026-10-06T07:23:15Z"
lastCommitAt: "2026-12-28T07:56:13Z"
lastReleaseAt: "2026-10-12T13:22:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 61
maintainers: ["syhgorath"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1406878045/8a187244-552a-4810-9ed2-03869523f9b5"
fundingLinks: ["GITHUB:https://github.com/syhgorath"]
---

# KeyLab

> **KeyLab**, eski adıyla **sshpocket**. Komut ve dosya adları (sshpocket.conf, `sshpocket` ikilisi, imza ad alanı) şimdilik değişmedi.

🇹🇷 Türkçe · 🇬🇧 [English](https://github.com/syhgorath/keylab/blob/HEAD/README.en.md)

macOS için, USB bellekten (veya herhangi bir klasörden) çalışan **tek dosyalık** bir SSH sunucu yöneticisi: yerel web arayüzü + komut satırı.
Her sunucu `servers/<ad>/` altında bir klasördür; passphrase macOS Keychain'de durur.
İmzalı **paketlerle** (şimdilik **linux-hardening**: sunucu sertleştirme; **utility**: saat dilimi/dil/NTP ayarı ve Docker, nginx, MariaDB, Redis gibi uygulamaların kurulumu) sunucuyu yönetebilirsiniz.

> **Sürüm 4 ile sshpocket (şimdi KeyLab) Go'da yeniden yazıldı.** Eski kabuk (bash) motoru depodan kaldırıldı; son hâli git geçmişinde ve `kabuk-referansi` etiketinde duruyor.
> Go sürümü onunla yan yana karşılaştırmalı testlerle doğrulandı; kabuğun çıktıları `testdata/` altında altın dosyalar olarak saklanır.
