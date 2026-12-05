---
repo: "openvax/pyensembl"
name: "pyensembl"
description: "Python interface to access reference genome features (such as genes, transcripts, and exons) from Ensembl"
readmeQualityOk: true
url: "https://github.com/openvax/pyensembl"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 410
forks: 77
openIssues: 1
closedIssues: 277
watchers: 18
contributors: 31
recentReleases: 0
createdAt: "2014-04-14T15:23:02Z"
lastCommitAt: "2026-12-05T12:27:54Z"
lastReleaseAt: "2026-05-12T16:52:48Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 99
undervaluedScore: 37
maintainers: ["iskandr", "nicozdeb", "chenyangsu"]
openGraphImageUrl: "https://opengraph.githubassets.com/b10c3883a2c06ed76bcae688f0b531fb21a420d3980e4b6a709885131e09e70b/openvax/pyensembl"
---

# PyEnsembl

PyEnsembl looks up genes, transcripts, exons and their protein and transcript
sequences in a pinned [Ensembl](https://www.ensembl.org/) release or in your
own GTF and FASTA files. It downloads and indexes an annotation once; after
that, queries run locally. It is the gene annotation layer of the
[OpenVax](https://github.com/openvax) tools:
[Varcode](https://github.com/openvax/varcode),
[Isovar](https://github.com/openvax/isovar),
[Topiary](https://github.com/openvax/topiary) and
[Vaxrank](https://github.com/openvax/vaxrank) use it, and it builds on
[datacache](https://github.com/openvax/datacache) for downloads and
[gtfparse](https://github.com/openvax/gtfparse) for reading GTF files.

## Install

annotation release:

```sh
python -m pip install pyensembl
pyensembl install --release 93 --species human
```

The second command selects human GRCh38 and downloads and indexes Ensembl
release 93's annotation, transcript and protein files, about 1.3 GB. It takes
several minutes. Whole-genome DNA is a separate, optional download.
