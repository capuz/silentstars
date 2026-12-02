---
repo: "yeager/hunspell-sv"
name: "hunspell-sv"
description: "Modern Swedish hunspell dictionary — SFOL 2.42 + translation memory (279k+ words)"
readmeQualityOk: true
url: "https://github.com/yeager/hunspell-sv"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 14
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-03-22T17:41:06Z"
lastCommitAt: "2026-12-01T23:57:53Z"
lastReleaseAt: "2026-10-24T09:25:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 55
maintainers: ["yeager"]
openGraphImageUrl: "https://opengraph.githubassets.com/99841277b9ae1b64a834048ab47a56ef54c399fad051e15ab6b47641cf500efd/yeager/hunspell-sv"
---

# hunspell-sv 🇸🇪

## Svenska

hunspell-sv är en modern svensk ordlista för Hunspell. Den bygger på SFOL och
kompletteras med SALDO, Folkets lexikon, SAOL, etablerad IT-terminologi och
manuellt granskade svenska FOSS-översättningar.

### Installera

### Python / PyPI

Installera ordlistans filer med pip:

```bash
python -m pip install hunspell-sv
```

Filerna placeras under Python-miljöns `share/hunspell`-katalog. Distribuera
dem från systemets paket eller kopiera `sv_SE.dic` och `sv_SE.aff` till
Hunspells systemkatalog när systeminstallation önskas. Paketet innehåller också
`sv_SE_expanded` som ett separat, kompletterande lexikon.

```bash
# Linux
sudo cp sv_SE.dic sv_SE.aff /usr/share/hunspell/

# macOS med Homebrew
cp sv_SE.dic sv_SE.aff /opt/homebrew/share/hunspell/
```

### Använd vid översättningsgranskning

En stavningsträff är en granskningssignal, inte ett automatiskt fel. Kontrollera
källtext, sammanhang, egennamn och terminologi med l10n-lint, svlang,
swedish-foss-terminology och swedish-tm innan text eller ordlista ändras. Lägg
inte till ord enbart för att de förekommer i en enskild katalog.
