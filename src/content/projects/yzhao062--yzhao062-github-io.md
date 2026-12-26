---
repo: "yzhao062/yzhao062.github.io"
name: "yzhao062.github.io"
description: "My personal website"
readmeQualityOk: true
url: "https://github.com/yzhao062/yzhao062.github.io"
homepage: "https://yzhao062.github.io/"
language: "HTML"
languages: ["HTML", "Python"]
languagePcts: [64, 20]
stars: 10
forks: 28
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 22
recentReleases: 0
createdAt: "2023-05-18T02:24:55Z"
lastCommitAt: "2026-12-26T07:30:33Z"
status: "thriving"
tags: ["funded", "fork_magnet"]
healthScore: 90
undervaluedScore: 83
maintainers: ["yzhao062", "github-actions[bot]", "langzippkk"]
openGraphImageUrl: "https://opengraph.githubassets.com/dff542fdade6297b87c5814bf58e182607fcae1bc78a52e1ef59f2c2f44d3fe4/yzhao062/yzhao062.github.io"
fundingLinks: ["GITHUB:https://github.com/yzhao062"]
postedAt: "2026-10-22T08:59:44.936Z"
---

# FORTIS Lab Website and CV

This repository hosts the [FORTIS Lab website](https://viterbi-web.usc.edu/~yzhao010/) and the LaTeX source for Yue Zhao's academic CV.

## How to Update Your Info on the Lab Page

Member sections are data-driven. Update JSON files instead of editing `lab.html` directly.

### Files to edit

- `data/lab-current-phd.json` for current Ph.D. students
- `data/lab-phd-alumni.json` for Ph.D. alumni (same card layout as current students)
- `data/lab-members.json` for current Master/Undergrad members and all past members

### Workflow

1. **Fork and clone** this repository.
2. **Add your photo** under `images/others/` (square, `.webp` preferred).
3. **Update the correct JSON file** (do **not** manually edit `lab.html`).
4. **Preview locally** by opening `lab.html` in a browser.
5. **Keep commits clean** (no `.DS_Store`, `.idea/*.xml`, etc.).
6. **Open a PR**.
