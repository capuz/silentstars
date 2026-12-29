---
repo: "Bloechle/zigzag"
name: "zigzag"
description: "Turns photos of documents into clean black on white, whatever the light. Binarization in Python, Java, JavaScript and WebGPU (ACM DocEng 2024 Best Paper)"
readmeQualityOk: true
url: "https://github.com/Bloechle/zigzag"
homepage: "https://bloechle.github.io/zigzag/"
language: "Python"
languages: ["Python", "HTML", "JavaScript"]
languagePcts: [30, 27, 25]
topics: ["binarization", "image", "java", "processing", "background-removal", "document-image-binarization", "image-processing", "javascript", "ocr", "python"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 1
createdAt: "2023-12-30T08:34:02Z"
lastCommitAt: "2026-12-29T11:50:15Z"
lastReleaseAt: "2026-12-29T10:26:18Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 75
maintainers: ["claude", "Bloechle"]
openGraphImageUrl: "https://opengraph.githubassets.com/6a69ef4febaf5eca12008b8579582aa4e3f2104aea2403928cf1e3da3ca5ecb2/Bloechle/zigzag"
---

Document image binarization and background removal — no machine learning, no dependency on a model, one small file per language.

ZigZag was published at ACM DocEng 2024, where it received the [Best Paper Award](https://www.acm.org/conferences/best-paper-awards-2024). This repository holds its three implementations, **Python, Java and JavaScript, which give the same output bit for bit**, a WebGPU accelerator, and a web app that works offline and never uploads anything.

## Quick start

**Python** 3.9+

```sh
pip install git+https://github.com/Bloechle/zigzag
zigzag photo.jpg                        # writes photo_ZZ.png
```

```python
from zigzag import process, read_rgb
out, info = process(read_rgb("photo.jpg"))      # HxWx3 uint8 RGB in, uint8 out
```

[`ports/zigzag.py`](https://github.com/Bloechle/zigzag/blob/HEAD/ports/zigzag.py) is a single file: copying it next to your code works too (it needs NumPy and OpenCV).

**Java** 11+, one file, no dependency, no compilation step

```sh
java ports/ZigZag.java photo.jpg
```
