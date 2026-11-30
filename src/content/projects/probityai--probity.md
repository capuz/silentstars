---
repo: "probityai/probity"
name: "probity"
description: "Open tools that check claims about AI agents against evidence you pin: an offline verifier with replayable decisions"
readmeQualityOk: true
url: "https://github.com/probityai/probity"
homepage: "https://probityai.github.io/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai-agents", "evidence", "provenance", "python", "attestation", "in-toto", "supply-chain-security", "verification", "agent-evidence", "ai-agent-safety"]
stars: 35
forks: 1
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-19T18:48:34Z"
lastCommitAt: "2026-11-30T15:06:38Z"
lastReleaseAt: "2026-10-20T03:50:23Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 37
maintainers: ["astrogilda", "probityai-pin-refresh[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a239ec64c384134d156192a545b4897bbaaee4ebd29de9254c84eebab297282d/probityai/probity"
---

# Probity

Open tools that check claims about AI agents against evidence you pinned: an offline verifier, an observer that records agent runs, and the tools around them. The conformance corpus, vocabulary and admission rules live in https://github.com/probityai/agent-evidence-vectors.

It's for auditors, incident reviewers and relying parties who need a decision they can replay, and for tool authors who want their records checked the same way.

Install the released verifier: `uv add agent-evidence-verify`, or `pip install agent-evidence-verify`.

Verified by Probity (github.com/probityai/probity). The `probityai` command line is released: `uv add probityai`, or `pip install probityai`.

## Quick start

Check a sample claim with the released package. You need Python 3.12 or newer and [uv](https://docs.astral.sh/uv/); there is nothing to clone:

```sh
samples="$(uvx --from agent-evidence-verify python -c 'import importlib.resources as r; print(r.files("agent_evidence_verify") / "samples")')"
uvx agent-evidence-verify "$samples/case.json" --policy "$samples/policy-june.json"
```

It prints a decision packet that opens:
