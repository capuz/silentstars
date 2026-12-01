---
repo: "peculiar-ragdoll/callosum"
name: "callosum"
description: "System One decisions on the model you already serve: calibrated probabilities over your options, in one forward pass, beside your agent's traffic"
readmeQualityOk: true
url: "https://github.com/peculiar-ragdoll/callosum"
language: "Python"
languages: ["Python"]
languagePcts: [82]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-15T12:16:25Z"
lastCommitAt: "2026-12-01T11:58:21Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 78
undervaluedScore: 12
maintainers: ["peculiar-ragdoll"]
openGraphImageUrl: "https://opengraph.githubassets.com/e979077e4a4ef07fe3c194d929a59fd47f6b6fe4bcbe8155b87ed1ae3e90ab42/peculiar-ragdoll/callosum"
---

# Callosum: `callo`

A System One classifier returns a probability for every option the caller defines, in one forward pass. Callosum
(Callo for short; the command is `callo`) gives the model you already run that ability: it is a small server in
front of llama-server, your agent's traffic passes through it unchanged, and the same model answers System One
requests (`POST /v1/systemone`) with no second model in memory. Quick questions run on reserved slots, so they do
not wait for the agent's long prompts to finish. Optionally the model thinks briefly before it answers, within a
token budget or a time limit.
