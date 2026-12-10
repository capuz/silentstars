---
repo: "pe-pan/matriky-index"
name: "matriky-index"
description: "Index matričních knih: strojový text z PERO OCR, opravy čtení a zápisy přečtené očima"
readmeQualityOk: true
url: "https://github.com/pe-pan/matriky-index"
language: "Python"
languages: ["Python"]
languagePcts: [83]
stars: 10
forks: 21
openIssues: 2
closedIssues: 32
watchers: 1
contributors: 21
recentReleases: 0
createdAt: "2026-10-21T11:09:51Z"
lastCommitAt: "2026-12-10T15:51:29Z"
status: "newborn"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 98
undervaluedScore: 63
maintainers: ["pe-pan", "github-actions[bot]", "bchts"]
openGraphImageUrl: "https://opengraph.githubassets.com/861fd329e4d2400451b78aa376c89e9cbce606fd88a9a1b0a0b8cae2c68e950f/pe-pan/matriky-index"
---

# Index matrik

Co už bylo z matričních knih přečteno – strojově (PERO OCR) i očima – bez vazby na konkrétní rodokmen. Slouží k tomu,
aby se stejná stránka nemusela znovu stahovat, OCRkovat ani číst. Index je veřejný a společný: kdo něco
nového přečte, pošle to sem (viz [Přispějte](#přispějte)).

**Čtěte s námi celé knihy:** stačí přepsat 70 řádků jednoho písaře a zbytek knihy přečte model, který se jeho ruku
naučí – návod v [CTENI-KNIHY.md](https://github.com/pe-pan/matriky-index/blob/HEAD/CTENI-KNIHY.md).

Kromě matrik sem patří i další knihy se jmény: pozemkové (gruntovní) knihy, soupisy poddaných, familiantské knihy. Mají
stejnou strukturu; druh knihy říká pole `druh` v `kniha.yaml` (`matrika`, `pozemková kniha`, `urbář`,
`soupis poddaných`, `berní rula`, `sčítání lidu`, `policejní přihlášky`, `familianti`, `noviny`, `kronika`; chybí-li, jde o matriku). Zápisy přečtené dřív
při práci na rodokmenu mají ve sloupci `cetl` poznámku „(z rodokmenu …)“.

Skeny se neukládají (lze je kdykoli stáhnout z archivu). Plné exporty z PERO (PAGE XML s obrysy řádků) jsou mimo git.
