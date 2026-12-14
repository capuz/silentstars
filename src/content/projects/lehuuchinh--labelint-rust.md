---
repo: "lehuuchinh/labelint-rust"
name: "labelint-rust"
description: "A fast linter for computer-vision datasets: finds broken labels, train/val leakage and format problems in YOLO, COCO, Pascal VOC and class-folder datasets."
readmeQualityOk: true
url: "https://github.com/lehuuchinh/labelint-rust"
homepage: "https://crates.io/crates/labelint"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["annotation", "cli", "coco", "computer-vision", "data-quality", "dataset", "linter", "machine-learning", "object-detection", "pascal-voc"]
stars: 10
forks: 15
openIssues: 20
closedIssues: 42
watchers: 0
contributors: 18
recentReleases: 10
createdAt: "2026-12-05T15:08:38Z"
lastCommitAt: "2026-12-14T09:53:19Z"
lastReleaseAt: "2026-12-09T04:15:20Z"
status: "thriving"
tags: ["needs_contributors", "release_machine", "fork_magnet"]
healthScore: 93
undervaluedScore: 72
maintainers: ["lehuuchinh", "sumitkhond111-del", "flaviomartil"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1484802613/a29fc331-e0ac-4967-bbb6-b628e37c54ac"
---

# labelint

English | [Tiếng Việt](https://github.com/lehuuchinh/labelint-rust/blob/main/docs/i18n/README.vi.md) | [add your language](https://github.com/lehuuchinh/labelint-rust/issues/138)

**A fast linter for computer-vision datasets.** labelint checks YOLO, COCO and
Pascal VOC detection datasets, the exports of CVAT and Label Studio, and image
classification datasets in class folders, for the problems that silently hurt
training: labels your trainer throws away, boxes outside the image, duplicate
and conflicting boxes, missing files, and the same picture in both the training
and the validation split.

**Contributors wanted:** [this list](https://github.com/lehuuchinh/labelint-rust/issues/173) shows what is free, for Python,
TypeScript, YAML and Rust, and some of it needs no code.

It is a single binary with no Python, no GPU and no setup. It works like
`clippy` or `ruff`, but for datasets: rule names, `file:line` locations, JSON
output, GitHub Actions annotations, and exit codes for CI.
