---
repo: "cannoloops/dixit"
name: "dixit"
description: "Dixit: registra, trascrive e riassume le riunioni in locale su macOS"
readmeQualityOk: true
url: "https://github.com/cannoloops/dixit"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [62, 34]
stars: 7
forks: 2
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-03T10:40:37Z"
lastCommitAt: "2026-12-22T08:56:14Z"
lastReleaseAt: "2026-11-18T17:37:52Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 91
undervaluedScore: 66
maintainers: ["cannoloops", "mlongosoft", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/96640ae6a064b47c90676b9140c30349698803b73c1036834bafa29360b8ba31/cannoloops/dixit"
---

Dixit si accende da solo quando inizia una call su Teams, Zoom o Meet, trascrive sul Mac, riconosce chi parla e a fine call scrive il riassunto adatto al tipo di riunione. Nessun dato esce dal computer: i modelli girano sul Mac e non serve Ollama né un servizio cloud.

**Sito:** [cannoloops.github.io/dixit](https://cannoloops.github.io/dixit/) · **Download:** [ultima versione](https://github.com/cannoloops/dixit/releases/latest)

## Cosa fa

- **Avvio e stop automatici:** registra quando inizia una call e si ferma quando finisce. Puoi anche avviare a mano.
- **Trascrizione in due tempi:** testo live mentre si parla (Parakeet) e trascrizione definitiva, più precisa, a fine call (Whisper large-v3).
- **Chi ha detto cosa:** nelle call Teams usa i nomi reali; altrimenti riconosce le voci e le distingue.
- **Muto rispettato su Teams:** se sei in muto nella call, la tua voce non viene registrata né trascritta.
- **Note durante la call:** scrivi una nota e premi Invio, e resta agganciata all'istante esatto. Le note compaiono dentro la trascrizione e aiutano il riassunto.
