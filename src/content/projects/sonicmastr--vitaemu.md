---
repo: "SonicMastr/VitaEMU"
name: "VitaEMU"
description: "Experimental LLE PlayStation Vita Emulator (Research Driven)"
readmeQualityOk: true
url: "https://github.com/SonicMastr/VitaEMU"
language: "C++"
languages: ["C++"]
languagePcts: [99]
stars: 8
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-12-22T17:49:27Z"
lastCommitAt: "2026-12-29T00:14:51Z"
status: "newborn"
tags: ["hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 50
maintainers: ["SonicMastr", "frangarcj"]
openGraphImageUrl: "https://opengraph.githubassets.com/7581daec800e2ad4139df58300a05ae100ed55f0408a0e195b4828d120b7b242/SonicMastr/VitaEMU"
fundingLinks: ["GITHUB:https://github.com/SonicMastr"]
---

# VitaEMU

[Consoles from a shop: a handheld and a PS TV with 3.74](https://github.com/SonicMastr/VitaEMU/blob/HEAD/docs/retail-handheld.md)

A hardware-level PS Vita emulator: it runs Sony's firmware on emulated chips instead of
reimplementing the operating system. Target firmware is 3.65.

The firmware's own shell, drawn by the emulated GPU. [More pictures](#pictures) are below.

## Status

The firmware boots from the first loader to the home screen, which answers to touch and buttons.
Its own applications start from there: Settings, Browser, Trophies, Videos, Music, Photos with the
cameras, Email, Calendar, Content Manager, near, Friends, Messages, Party, PS4 Link, Parental Controls and the kit's
Package Installer. Those that live on PlayStation Network ask you to sign up, and go no further. No game has been tried yet, and the
firmware refuses homebrew, as on any kit that is not activated.
Sony's consumer firmware for kits ("Which firmware" below) goes through its first setup to its home screen, too, and all
17 applications there were started.
