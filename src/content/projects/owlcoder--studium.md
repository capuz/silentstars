---
repo: "owlCoder/studium"
name: "studium"
description: "STUDIUM — informacioni sistem za podršku nastavi i studentskom radu. Studentski projekat iz predmeta Elementi razvoja softvera, FTN Novi Sad."
readmeQualityOk: true
url: "https://github.com/owlCoder/studium"
language: "C#"
languages: ["C#"]
languagePcts: [95]
stars: 9
forks: 7
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 99
recentReleases: 0
createdAt: "2026-09-17T11:43:49Z"
lastCommitAt: "2026-12-04T19:54:59Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 77
undervaluedScore: 47
maintainers: ["ZekonjaF", "iLLmaticus47", "Chupiiili"]
openGraphImageUrl: "https://opengraph.githubassets.com/72c66077e809a43df407025ca5476d41490de2f21a043f254eb5b94555b7d5cd/owlCoder/studium"
---

# STUDIUM

**STUDIUM** je studentski projekat iz predmeta **Elementi razvoja softvera (ERS)**, Fakultet tehničkih nauka, Univerzitet u Novom Sadu. Cilj je razvoj informacionog sistema za podršku nastavi i studentskom radu.

Polazni dokument projekta je specifikacija sa funkcionalnim zahtevima **ST-001–ST-100**. Ona definiše očekivano ponašanje, poslovna pravila i primere. Kod iz ovog repozitorijuma **nije kompletna implementacija** specifikacije.

## Šta je pripremljeno

Početni šablon, napravljen po uzoru na nastavni primer Logger–Blogger, sadrži:

| Projekat | Odgovornost |
| --- | --- |
| `Domain` | Domenski entiteti i invarijante; ne zavisi od drugih projektnih slojeva |
| `Application` | Slučajevi upotrebe, portovi (interfejsi) i izlazni modeli |
| `Infrastructure` | Tehničke implementacije portova; na početku memorijski adapter |
| `Api` | Minimalni HTTP ulaz i composition root |
| `ConsoleUi` | Jednostavan konzolni ulaz za demonstraciju istog slučaja upotrebe |
| `Tests` | NUnit/Moq testovi domena, aplikacionog sloja i adaptera |
