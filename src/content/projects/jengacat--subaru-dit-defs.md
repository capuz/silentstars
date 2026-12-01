---
repo: "Jengacat/subaru-dit-defs"
name: "subaru-dit-defs"
description: "Experimental Subaru DIT ECU Definitions Derived from ECU RE Efforts"
readmeQualityOk: true
url: "https://github.com/Jengacat/subaru-dit-defs"
language: "PowerShell"
languages: ["PowerShell", "Python"]
languagePcts: [49, 43]
topics: ["ecu", "ecu-definitions", "ecu-tuning", "ecuflash", "romraider", "subaru", "wrx", "fa20dit", "fa24dit", "fastecu"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 4
watchers: 2
contributors: 2
recentReleases: 1
createdAt: "2026-11-03T05:38:38Z"
lastCommitAt: "2026-12-01T21:49:35Z"
lastReleaseAt: "2026-11-26T05:30:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 54
maintainers: ["Jengacat"]
openGraphImageUrl: "https://opengraph.githubassets.com/bf1680c247d3b74666385113874dbef92c8383f285b5c5e2ff732ef27f44bfd1/Jengacat/subaru-dit-defs"
---

# subaru-dit-defs

RomRaider and EcuFlash definitions, logging tools and a tuning guide for Subaru's Direct-Injected Turbocharged engine ECUs, covering the FA20DIT, FB16DIT and FA24DIT engine platforms. The list of supported ROMs is below.

The definitions were built from scratch from my own analysis of stock ROMs. No existing community definition was
used as a source, so table names, scalings and descriptions are my own. Every table in every ROM's definition is
placed from that ROM's own code. Every table also carries
a plain-English summary and a description of what the ECU does with it.

Across the supported ROMs, each definition averages roughly **1,280 entries**: about 1,090 maps and curves and
about 190 single values and switches. On top of that, each has a table for every trouble code (about 225), with its enable and fail-safe settings. The exact count for
each ROM is in the [ROM lists](#rom-lists).

> **Status: beta. Nothing has been validated on a running engine or flashed to a car yet.** Read the
> [known issues](#known-issues) before you use them, and always keep a stock read of the ECU.
