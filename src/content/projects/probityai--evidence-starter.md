---
repo: "probityai/evidence-starter"
name: "evidence-starter"
description: "Template: record a signed agent action, check a claim about it offline, and replay the conformance vectors in CI."
readmeQualityOk: true
url: "https://github.com/probityai/evidence-starter"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-evidence", "conformance-testing", "template"]
stars: 27
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-16T23:54:32Z"
lastCommitAt: "2026-12-29T22:48:52Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 88
undervaluedScore: 36
maintainers: ["astrogilda", "probityai-pin-refresh[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/599142cc18e326820459d9cae4427cc6e812cf3a25631c3f24b36e33ff7e15d3/probityai/evidence-starter"
---

# evidence-starter

A template project that checks a claim about a retained, signed agent action offline, with the packages pinned and the conformance Action already in CI.

It is for anyone wiring agent evidence into their own harness, evaluation pipeline or review process who wants a working base to change rather than a blank repository.

[Use this template](https://github.com/new?template_name=evidence-starter&template_owner=probityai), or clone it and install the pinned packages (Python 3.12 or later):

```sh
git clone https://github.com/probityai/evidence-starter && cd evidence-starter
python3 -m venv .venv && .venv/bin/pip install ".[test]"
```

## 30-second example

```sh
.venv/bin/evidence-starter run
```

```text
retained /work/result.txt in run
decision: supported (assertion_matches_authenticated_history)
```
