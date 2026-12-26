---
repo: "TL-System/ns.py"
name: "ns.py"
description: "ns.py: a Pythonic Discrete-Event Network Simulator"
readmeQualityOk: true
url: "https://github.com/TL-System/ns.py"
language: "Python"
languages: ["Python"]
languagePcts: [96]
stars: 169
forks: 34
openIssues: 0
closedIssues: 18
watchers: 3
contributors: 8
recentReleases: 0
createdAt: "2020-11-19T11:25:28Z"
lastCommitAt: "2026-12-26T23:46:01Z"
lastReleaseAt: "2023-12-23T01:01:29Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 92
undervaluedScore: 44
maintainers: ["baochunli"]
openGraphImageUrl: "https://opengraph.githubassets.com/5401c8427e8e4af326de7605448214c59f81ddd2021651396cdd29cc93987e48/TL-System/ns.py"
---

# ns.py: A Pythonic Discrete-Event Network Simulator

This discrete-event network simulator is based on [`simpy`](https://simpy.readthedocs.io/en/latest/), which is a general-purpose discrete event simulation framework for Python. `ns.py` is designed to be flexible and reusable, and can be used to connect multiple networking components together easily, including packet generators, network links, switch elements, schedulers, traffic shapers, traffic monitors, and demultiplexing elements.

Use it to study packet timing, scheduling, queue occupancy, and congestion
control by connecting small components through `out` and `put(packet)`. The
models deliberately omit some production protocol mechanisms; read the
[model notes](https://github.com/TL-System/ns.py/blob/HEAD/docs/model_notes.md) before interpreting results as TCP, WFQ or
RED behavior. The [test suite](https://github.com/TL-System/ns.py/blob/HEAD/tests/) groups checks by component. The
[reference fixtures](https://github.com/TL-System/ns.py/blob/HEAD/tests/reference/README.md) document comparisons with Days.

## Installation

### From PyPI

```shell
pip install ns.py
```
