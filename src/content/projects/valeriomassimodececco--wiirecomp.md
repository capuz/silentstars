---
repo: "ValerioMassimoDeCecco/wiirecomp"
name: "wiirecomp"
description: "Universal Wii Static Recompiler (AOT) and Windows Native DirectX 12 Runtime"
readmeQualityOk: true
url: "https://github.com/ValerioMassimoDeCecco/wiirecomp"
language: "C++"
languages: ["C++"]
languagePcts: [99]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-23T12:35:19Z"
lastCommitAt: "2026-12-14T19:55:03Z"
lastReleaseAt: "2026-12-07T11:19:08Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 51
maintainers: ["ValerioMassimoDeCecco", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/60e8577e5e4a39d02f5d632af0acb6e41abba823db5f9fdabe30349f867804ba/ValerioMassimoDeCecco/wiirecomp"
---

# Wii Native Windows Porting System (WiiRecomp)

> **Stato: sperimentale.** WiiRecomp traduce il codice macchina PowerPC 750CL di un eseguibile
> Wii (`.dol`) in C++ e lo esegue su Windows dentro un runtime che reimplementa memoria, GPU,
> audio, IOS e input. Le istruzioni del gioco girano come codice x86-64 nativo: non c'è un
> emulatore di istruzioni PowerPC nel percorso caldo. **GPU, DSP audio e IOS non sono nativi**:
> sono reimplementati ad alto livello (HLE) o emulati in software
> ([Che cosa viene eseguito davvero](#-che-cosa-viene-eseguito-davvero)).
> Un solo titolo commerciale (FIFA 15) è stato portato fino al gameplay; il percorso usato
> dall'utente finale ("Converti in EXE Windows", senza compilatore) è un **runtime JIT**, non una
> ricompilazione statica. Limiti: [Limiti noti](#-limiti-noti) ·
> [docs/COMPATIBILITY.md](https://github.com/ValerioMassimoDeCecco/wiirecomp/blob/HEAD/docs/COMPATIBILITY.md).

Obiettivo dichiarato: giochi basati su RVL SDK; il supporto è oggi limitato al titolo di riferimento.
