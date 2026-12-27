---
repo: "lehuuchinh/labelint-rust"
name: "labelint-rust"
description: "A fast linter for computer-vision datasets: finds broken labels, train/val leakage and format problems in YOLO, COCO, Pascal VOC and class-folder datasets."
readmeQualityOk: true
url: "https://github.com/lehuuchinh/labelint-rust"
homepage: "https://crates.io/crates/labelint"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["annotation", "cli", "coco", "computer-vision", "data-quality", "dataset", "linter", "machine-learning", "object-detection", "pascal-voc"]
stars: 13
forks: 22
openIssues: 20
closedIssues: 70
watchers: 0
contributors: 24
recentReleases: 10
createdAt: "2026-12-05T15:08:38Z"
lastCommitAt: "2026-12-27T18:27:26Z"
lastReleaseAt: "2026-12-09T04:15:20Z"
status: "thriving"
tags: ["needs_contributors", "release_machine", "fork_magnet"]
healthScore: 95
undervaluedScore: 70
maintainers: ["lehuuchinh", "sumitkhond111-del", "flaviomartil"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1484802613/a29fc331-e0ac-4967-bbb6-b628e37c54ac"
---

# labelint

English | [Tiếng Việt](https://github.com/lehuuchinh/labelint-rust/blob/main/docs/i18n/README.vi.md) | [हिन्दी](https://github.com/lehuuchinh/labelint-rust/blob/main/docs/i18n/README.hi.md) | [add your language](https://github.com/lehuuchinh/labelint-rust/issues/138)

**A fast linter for computer-vision datasets.** labelint checks YOLO, COCO and
Pascal VOC detection datasets, the files of CVAT, Label Studio and LabelMe,
masks for semantic segmentation, tracking videos in the MOT format, and image
classification datasets in class folders or with a CSV file, for the problems
that silently hurt training: labels your trainer throws away, boxes outside the
image, duplicate and conflicting boxes, masks that teach nothing, missing files,
track ids that jump to another object, and the same picture in both the training
and the validation split.

**Contributors wanted:** [this list](https://github.com/lehuuchinh/labelint-rust/issues/173) shows what is free, for Python,
TypeScript, YAML and Rust, and some of it needs no code.
