---
repo: "ThinkFlowLab/nullius"
name: "nullius"
description: "An evaluation framework for AI agents. Bring any benchmark, agent or capability, run it on your machines, and inspect the evidence behind every score."
readmeQualityOk: true
url: "https://github.com/ThinkFlowLab/nullius"
homepage: "https://thinkflowlab.ai/nullius"
language: "Python"
languages: ["Python"]
languagePcts: [85]
topics: ["agentic-ai", "benchmark", "evals", "evaluation", "observability", "reproducibility"]
stars: 10
forks: 7
openIssues: 45
closedIssues: 211
watchers: 0
contributors: 8
recentReleases: 6
createdAt: "2026-11-05T12:46:20Z"
lastCommitAt: "2026-11-30T14:15:53Z"
lastReleaseAt: "2026-11-27T22:43:48Z"
status: "newborn"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 95
undervaluedScore: 70
maintainers: ["harenome", "aitianshi", "pierreleca"]
openGraphImageUrl: "https://opengraph.githubassets.com/0c95fd1bd5354bff3b8c7ee8d0d8f1ee4cee7062ccac93f37ede2c2171ff066e/ThinkFlowLab/nullius"
discussionCount: 2
---

Nullius runs AI evaluations on your machines and opens every score into the
evidence behind it, so you know whether the agent failed or the benchmark did.\
Add your own benchmark, agent or capability with a single prompt and iterate
faster.

## Quickstart

Python 3.12+ and [uv](https://docs.astral.sh/uv/); a model key to run
benchmarks; Docker or Podman for the container backend; Docker for Harbor.

```bash
uv tool install nullius-eval
nullius serve
```

A specific version: `uv tool install nullius-eval==0.3.0`.\
The main branch, from source:

```bash
git clone https://github.com/thinkflowlab/nullius.git
cd nullius
uv run --no-project --with-requirements app/requirements.txt app/app.py
```

Open **[127.0.0.1:5057](http://127.0.0.1:5057)** to go straight to **Runs**.\
The [Quickstart guide](https://github.com/ThinkFlowLab/nullius/blob/HEAD/docs/getting-started.md) covers the rest.

```bash
# open job folders from the command line
nullius serve /path/to/harbor/jobs /path/to/other/jobs

# another address or port; APP_HOST and APP_PORT also work as environment variables
nullius serve --host 127.0.0.1 --port 8080
```
