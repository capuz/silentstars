---
repo: "marqov-dev/marqov-sdk"
name: "marqov-sdk"
description: "Open-source Python SDK for running quantum circuits across multiple hardware backends"
readmeQualityOk: true
url: "https://github.com/marqov-dev/marqov-sdk"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 15
forks: 22
openIssues: 21
closedIssues: 83
watchers: 0
contributors: 8
recentReleases: 5
createdAt: "2026-06-02T20:37:29Z"
lastCommitAt: "2026-12-01T23:50:30Z"
lastReleaseAt: "2026-09-25T19:55:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 94
undervaluedScore: 65
maintainers: ["ddri", "AsherNoble"]
openGraphImageUrl: "https://opengraph.githubassets.com/1cb97ec18c6e3a46c0b4253e13109e27f4add24f623de886fa7e9f2be294033c/marqov-dev/marqov-sdk"
---

# Marqov SDK

Orchestration engine for hybrid quantum-classical workflows.

Run a Bell state immediately — no credentials, no infrastructure:

```python
import asyncio
from marqov.circuits import Circuit
from marqov.executors import LocalExecutor

async def main():
    result = await LocalExecutor().execute(
        Circuit().h(0).cnot(0, 1), shots=1000
    )
    print(result.counts)  # {'00': ~500, '11': ~500}

asyncio.run(main())
```

Scale to parallel workflows across any backend:

```python
from marqov import task, workflow, bell_state
from marqov.executors import LocalExecutor

@task
async def measure(shots):
    result = await LocalExecutor().execute(bell_state(), shots=shots)
    return result.counts

@workflow
def multi_shot_study(shot_counts):
    return [measure(n) for n in shot_counts]  # all run in parallel

dispatch = multi_shot_study([100, 500, 1000, 5000])
# dispatch.run(client) — needs a Temporal worker
```
