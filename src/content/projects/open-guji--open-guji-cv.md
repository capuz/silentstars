---
repo: "open-guji/open-guji-cv"
name: "open-guji-cv"
description: "Ancient Book Image Processing"
originalDescription: "古籍图像处理"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/open-guji/open-guji-cv"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 17
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-02-21T23:53:19Z"
lastCommitAt: "2026-12-25T03:51:15Z"
lastReleaseAt: "2026-10-25T00:54:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 67
maintainers: ["claude", "sheldonlidev"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad8ff09f0977444d804c90c54c78bdab58d863505eeca4df7f7a5b9d92049b85/open-guji/open-guji-cv"
---

# Open Guji CV

A pipeline that recognizes ancient Chinese books character by character from scanned page images, producing text with coordinates for each character.

---

## What it does

It turns a scanned volume of an ancient book into text with per-character coordinates, in four main steps:

1. **Layout** (layout): page frame, ruled lines, columns, and page type;
2. **Cut** (cut): split each column into individual character cells;
3. **Read** (read): produce candidate characters for each cell (alignment with a collated edition, glyph library, OCR, etc.);
4. **Decide** (decide): merge the evidence to settle each character, and send uncertain ones to human review.

The fact sheet for steps, outputs, and parameters is at [doc/README.md](https://github.com/open-guji/open-guji-cv/blob/HEAD/doc/README.md); introductions and tutorials are in the Wiki ([wiki/Home.md](https://github.com/open-guji/open-guji-cv/blob/HEAD/wiki/Home.md)).

---
