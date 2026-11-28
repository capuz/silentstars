---
repo: "getdummie/dummie"
name: "dummie"
description: "Secure computers for everyone."
readmeQualityOk: true
url: "https://github.com/getdummie/dummie"
homepage: "https://dummie.dev"
language: "Go"
languages: ["Go", "Vue"]
languagePcts: [51, 32]
topics: ["ai", "code-execution", "sandbox", "vm", "web-development"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-03-19T10:35:17Z"
lastCommitAt: "2026-11-28T12:03:13Z"
lastReleaseAt: "2026-08-24T17:29:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 57
maintainers: ["codingcoffee", "rhnvrm"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3bd9357ec093549c8404950035ce25bbdeeedee3ccfc3ccdb98ce7f78e96871/getdummie/dummie"
---

A smarter way to work.<br>
  VM booted in seconds, sealed off from everything else,<br>
  and yours for as long as you need it.

---

## What this is

dummie hands out sandboxes that are virtual machines. Every guest gets its own
kernel, its own filesystem and its own network stack, so code you did not write
and cannot trust has nothing to escape into. The kernel is built in-tree and
stripped to what a short-lived guest needs, which is what makes cold boot fast
enough to sit in a request path.

It is self-hostable end to end: a control plane you run once, and as many hosts
as you want behind it.

- **Hardware isolation, not namespaces.** A sandbox is a microVM, not a container.
- **Per-run network policy.** Pick the domains and ports you want to whitelist
  for your VM
- **One binary to deploy.** Single binary deploy.

## Repository layout

Each directory is a project in its own right.
