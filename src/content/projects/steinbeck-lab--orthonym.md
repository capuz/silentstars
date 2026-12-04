---
repo: "Steinbeck-Lab/Orthonym"
name: "Orthonym"
description: "Deterministic IUPAC names for organic structures (SMILES in). Names are checked by an OPSIN round trip, and the engine declines rather than guess. Inorganic and coordination nomenclature is covered only in small part."
readmeQualityOk: true
url: "https://github.com/Steinbeck-Lab/Orthonym"
homepage: "https://orthonym.decimer.ai"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["chemical-names", "cheminformatics", "chemistry", "iupac", "iupac-nomenclature", "nomenclature", "opsin", "preferred-iupac-name", "python", "rdkit"]
stars: 25
forks: 5
openIssues: 0
closedIssues: 11
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-09-29T16:13:20Z"
lastCommitAt: "2026-12-04T20:29:16Z"
lastReleaseAt: "2026-10-23T09:39:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 54
maintainers: ["Kohulan", "steinbeck"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1395915962/fcbf0df2-d45a-40ee-90fe-ee80e4462a32"
discussionCount: 1
---

**An organic structure goes in as SMILES. A verified IUPAC name comes out, or a clear "no". Never a guess.**

Built for organic chemistry. For inorganic and metal compounds, read [Scope](#scope-organic-chemistry) first.

## Scope: organic chemistry

Orthonym is built for organic structures. It follows the IUPAC recommendations for organic chemistry (the
2013 "Blue Book"), and it names many organometallic compounds by them (`diethylzinc`, `ferrocene`). It does
not implement inorganic or coordination nomenclature (the IUPAC "Red Book").

described under [Scope](#scope-organic-chemistry), and for a metal compound the check confirms the atoms and
charges, not the bonds to the metal.</sub>

## What it names

How a name is made and checked, step by step: [How it works](https://github.com/Steinbeck-Lab/Orthonym/blob/HEAD/guide/how-it-works.md).

## Quick start

```bash
pip install orthonym                      # or: conda install -c conda-forge orthonym
orthonym --fetch-jars                     # one time: downloads and checks the OPSIN and centres jars
```
