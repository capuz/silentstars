---
repo: "voidful/nlp2"
name: "nlp2"
description: "⚙️Tool for NLP - handle file and text"
readmeQualityOk: true
url: "https://github.com/voidful/nlp2"
homepage: "https://pypi.org/project/nlp2/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 15
forks: 6
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2018-02-13T07:14:44Z"
lastCommitAt: "2026-12-26T20:38:15Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 40
maintainers: ["voidful"]
openGraphImageUrl: "https://opengraph.githubassets.com/18b6782e5bf51d37e45d8273fdc609422849c7237176c62a3ce6e76d20ced9fd/voidful/nlp2"
---

# 🔨 nlp2 🔧

Tools for NLP using Python

Read UTF-8 files, clean text, split sentences and pool word vectors in Python.

## Usage

Install:

```
pip install nlp2
```

### From text to a one-column CSV

The examples below use this checkout (`python -m pip install .`). They only
need Python's standard library. The optional `LMUtil` loads PyTorch and
Transformers on demand. Importing `nlp2` leaves the PyTorch random seed alone.

```python
from pathlib import Path
from tempfile import TemporaryDirectory
from nlp2 import read_files_into_lines, split_lines_by_punc, write_csv, read_csv

with TemporaryDirectory() as directory:
    source = Path(directory) / "input.txt"
    output = source.with_suffix(".csv")
    source.write_text("龘同學，Hello。\nMeet me at 3 pm! Walk 3.5 km.", encoding="utf-8")
    sentences = split_lines_by_punc(read_files_into_lines(source), max_len=None, separators="，。！？")
    write_csv(sentences, output)
    assert read_csv(output) == [["龘同學"], ["Hello"], ["Meet me at 3 pm"], ["Walk 3.5 km."]]
```
