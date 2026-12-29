---
repo: "second-moment-ai/shmem"
name: "shmem"
description: "Portable, human-readable long-term memory for LLM agents"
readmeQualityOk: true
url: "https://github.com/second-moment-ai/shmem"
homepage: "https://shmem.secondmoment.ai"
language: "Go"
languages: ["Go"]
languagePcts: [85]
stars: 42
forks: 2
openIssues: 48
closedIssues: 89
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-09-28T22:43:03Z"
lastCommitAt: "2026-12-29T21:51:15Z"
lastReleaseAt: "2026-10-29T04:01:47Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 43
maintainers: ["thisisdhaas", "etrain", "tybritten"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc1bd7607b501ea983c7858e09c5d0d236bdd10e20bd84603f59ac3258e14bad/second-moment-ai/shmem"
discussionCount: 0
---

# shmem

**[Website](https://shmem.secondmoment.ai/)** ·
**[Docs](https://shmem.secondmoment.ai/docs/)** ·
**[Quick start](https://shmem.secondmoment.ai/docs/get-started/)** ·
**[Blog](https://shmem.secondmoment.ai/blog/)**

Long-term memory for you and your coding agents. shmem saves every session in
Claude Code, Codex, and your other agents, and answers questions about that past
work with answers grounded in, and citing, what was actually said.

```
$ shmem ask "why did we switch the API from sessions to JWTs?"

The API has to stay stateless so it can scale horizontally behind the load
balancer, and server-side sessions would have needed a shared store. You chose
JWTs with short expiry and a refresh token instead [1], and moved the refresh
token into an httpOnly cookie after the XSS review [2].

Sources
  [1] Auth decision: JWT over sessions, API must stay stateless
      Feb 12 14:10 · api · github.com/acme/api
  [2] Refresh token moved to httpOnly cookie
      Mar 3 09:42 · api · github.com/acme/api
```

Your agents use the same memory through their own tools, so a new session
already knows what earlier ones decided.
