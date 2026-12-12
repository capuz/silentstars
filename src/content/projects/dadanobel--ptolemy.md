---
repo: "dadanobel/ptolemy"
name: "ptolemy"
description: "A PowerPC-based Mac emulator for Apple Silicon processors. It supports Mac OS 9 and X without any modifications: PowerPC code is converted to ARM64 and executed on Mac cores managed by Hypervisor.framework, while a custom drivers controls the emulated Radeon and Voodoo cards, whose 3D graphics are processed on the GPU using Metal."
readmeQualityOk: true
url: "https://github.com/dadanobel/ptolemy"
language: "C"
languages: ["C"]
languagePcts: [69]
stars: 161
forks: 8
openIssues: 5
closedIssues: 6
watchers: 4
contributors: 3
recentReleases: 6
createdAt: "2026-10-19T10:22:39Z"
lastCommitAt: "2026-12-12T18:49:18Z"
lastReleaseAt: "2026-12-10T20:37:34Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 87
undervaluedScore: 30
maintainers: ["claude", "dadanobel", "agoodkind"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1425445320/740f7a14-ac63-4917-9e36-eeca04434f45"
---

# Ptolemy

[docs/open_letter.md](https://github.com/dadanobel/ptolemy/blob/HEAD/docs/open_letter.md): An Open Letter on the Use of AI in the Project

Ptolemy is a PowerPC Mac emulator for Apple silicon. It runs Mac OS 9.2.2 and Mac OS X from 10.0 to Leopard
10.5 for PowerPC, unmodified (their own kernel or nanokernel, drivers, Finder and applications), in a window or full
screen on a current Mac. The PowerPC code is translated to ARM64 and runs on the Mac's CPU cores under
Hypervisor.framework; the systems' own graphics drivers drive an emulated ATI Radeon 9700, Radeon 9000 or 3dfx
Voodoo 5 5500, whose 2D and 3D work runs on the Mac's GPU through Metal.

**1.0 beta 6**, the largest release since the first beta. A hobby project, made for fun by a human and several
frontier models. Expect rough edges: most applications and games have never been tried.
[Download it](#download) · [what's new](#whats-new-in-beta-6) · [how it works](#how-it-works) · [build it](#building)

## In short

If you miss your Power Mac G4 or PowerBook G4, Ptolemy gives you one back, in a window on your Mac.
