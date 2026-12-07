---
repo: "diegochagas/image-skills"
name: "image-skills"
description: "Agent skills for comics and manga: AI comic studio (one reviewed page at a time, editable GIMP XCF lettering), scan translation to PSD/XCF, page downloader, CBR/CBZ, PDF/PSD conversion, OCR"
readmeQualityOk: true
url: "https://github.com/diegochagas/image-skills"
language: "Python"
languages: ["Python"]
languagePcts: [78]
topics: ["ai", "comic", "comic-ai", "comics", "gimp", "higgsfield", "photoshop", "automation"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-25T14:57:09Z"
lastCommitAt: "2026-12-07T14:02:27Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 88
undervaluedScore: 46
maintainers: ["diegochagas"]
openGraphImageUrl: "https://opengraph.githubassets.com/175c140adc8d4cb05e958e8c95bbf21496701f5aa6851ac782a4d1af9590bbb5/diegochagas/image-skills"
---

# image-skills

Diego's agent skills for making and working with comics and manga: an AI
comic studio (page scripts → AI-generated pages reviewed one by one, every
page a layered Photoshop `.psd` with editable text → `.cbz`), manga scans →
letter-ready or PT-BR-translated layered PSD/XCF files (text boxes sized to
show their whole text), a double-page scan splitter (one flattened PSD per
page, gutter shadow turned back into paper), a pattern-based
page downloader, and small CLI skills for comic archives, PDF/PSD
conversion and image batches, an AI text eraser
(textless copies of pages, nothing else changed), a PSD folder sync that
only replaces pages whose art was not cropped, a PSD ⇄ XCF converter that
keeps the lettering editable on both sides, and a local page index: a vision
model describes every page of a folder so that pages can be searched by what
is drawn on them.

> These skills are tailored to this machine (GIMPhoto, a flatpak GIMP 3; a Higgsfield
> Plus subscription, Brazilian Portuguese as the target language). Treat them
> as examples and adapt rather than reuse verbatim.

## Layout

Flat, one directory per skill:
