---
repo: "AI-ModCon/discovery-local"
name: "discovery-local"
description: "Run the Genesis Discovery Engine and the xCard Registry locally with docker compose"
readmeQualityOk: true
url: "https://github.com/AI-ModCon/discovery-local"
language: "Python"
languages: ["Python"]
languagePcts: [87]
stars: 13
forks: 2
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-10-01T21:06:28Z"
lastCommitAt: "2026-12-17T22:54:01Z"
status: "thriving"
tags: []
healthScore: 72
undervaluedScore: 22
maintainers: ["annna-gian", "rafaelfsilva"]
openGraphImageUrl: "https://opengraph.githubassets.com/aa7c4b01528da58237265810fc4544c9f02eeebc96c00e3cc04a46eb1d12b30b/AI-ModCon/discovery-local"
---

# Discovery Engine + xCard Registry, on your laptop

The engine and the real AmSC xCard Registry running together locally. No AmSC
account, no VPN, no AWS. You can register a card through the registry and find
it in engine search.

One exception, and only one: the workflow assistant calls a language model
through the AmSC Model Access Gateway, which needs an AmSC account and, from
what we have seen, the AmSC network. Everything else here works offline.

Every service here is the same image that runs on the cluster. Only what sits
underneath them changes.

## Before you start

You need no AmSC account, no GitLab account, no AWS credentials and no VPN --
except for the workflow assistant, which is the one feature that calls out to a
language model. You do need the following, and it is worth checking all six
rather than discovering them one failure at a time.

**A supported platform.** The published images are multi-architecture, so
`docker compose pull` resolves `linux/amd64` or `linux/arm64` to match your
machine and there is nothing for you to choose. That covers Intel and AMD,
Apple Silicon, and Windows, where Docker Desktop runs these Linux containers
through WSL2.
