---
repo: "loro-dev/loro-py"
name: "loro-py"
description: "Python bindings for Loro CRDTs"
readmeQualityOk: true
url: "https://github.com/loro-dev/loro-py"
homepage: "https://loro.dev"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [65, 35]
topics: ["crdt", "local-first", "loro", "loro-crdt", "python"]
stars: 31
forks: 5
openIssues: 5
closedIssues: 8
watchers: 4
contributors: 9
recentReleases: 0
createdAt: "2024-12-31T08:06:15Z"
lastCommitAt: "2026-12-28T13:33:39Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 74
undervaluedScore: 37
maintainers: ["zxch3n", "lodystage[bot]", "Leeeon233"]
openGraphImageUrl: "https://opengraph.githubassets.com/859f3543d02005388353b43106071d8c921a9d56d3a4b5d7818e25e468b1b41e/loro-dev/loro-py"
---

Python bindings for [Loro CRDT](https://github.com/loro-dev/loro). If you have
any issues or suggestions, please feel free to create an issue or join our
[Discord](https://discord.gg/tUsBSVfqzf) community.

## Features

- High-performance CRDT operations with Rust implementation
- Rich data types support: Text, List, Map, Tree, Movable List, Counter
- Python-friendly API design

## Installation

```shell
pip install loro
```

## Quick Start

```python
from loro import LoroDoc

# Create a new document
doc = LoroDoc()
# Get a text container
text = doc.get_text("text")
# Insert text
text.insert(0, "Hello, Loro!")
# store the `subscription` reference to prevent garbage collection
sub = doc.subscribe_root(lambda e: print(e))
doc.commit()
```

## Development

### Prerequisites

- Python 3.8+
- Rust toolchain
- [maturin](https://github.com/PyO3/maturin)

### Setup Development Environment

1. Clone the repository

```shell
git clone https://github.com/loro-dev/loro-py
cd loro-py
```

2. Install development dependencies and run

```shell
# choose your python venv
pip install maturin
maturin develop
```
