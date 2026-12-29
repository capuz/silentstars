---
repo: "lucaswiman/frontrun"
name: "frontrun"
description: "Python library for controlling ordering of concurrent events to find and reproduce race conditions"
readmeQualityOk: true
url: "https://github.com/lucaswiman/frontrun"
language: "Python"
languages: ["Python"]
languagePcts: [91]
stars: 7
forks: 1
openIssues: 1
closedIssues: 5
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-02-17T23:55:55Z"
lastCommitAt: "2026-12-29T05:36:17Z"
lastReleaseAt: "2026-11-25T19:38:48Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 44
maintainers: ["lucaswiman", "claude", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/e3d141202169113beb90f3262804661307b11c3959404c9f7a8c934598bafe40/lucaswiman/frontrun"
---

# Frontrun

Deterministic concurrency testing for Python.

```bash
pip install frontrun
```

Frontrun runs your concurrent code under a scheduler it controls, explores the ways threads (or asyncio tasks, or OS processes) can interleave, and — when an interleaving breaks your invariant — hands you a deterministic, replayable counterexample plus a causal explanation of exactly which operations conflicted. Races either reproduce every time or do not exist within the explored bounds — no `sleep()` tuning, no stress loops, no flaky retries. In the spirit of Rust's [loom](https://github.com/tokio-rs/loom), for Python.

## Sixty seconds: find a race and prove it

This counter is not atomic. Frontrun finds the interleaving that proves it — no markers, no annotations, no code changes:

```python
import frontrun

class Counter:
    def __init__(self):
        self.value = 0

    def increment(self):
        temp = self.value
        self.value = temp + 1

def test_counter_is_atomic():
    result = frontrun.explore(
        setup=Counter,
        workers=Counter.increment,
        count=2,
        invariant=lambda c: c.value == 2,
    )
    result.assert_holds()
```
