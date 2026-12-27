---
repo: "Agentboxx-dev/Agentboxx"
name: "Agentboxx"
description: "A tamper-evident flight recorder for AI agents. Sandboxed execution, cryptographic signing (HMAC & Ed25519), loop detection, and audit reports. pip install agentboxx"
readmeQualityOk: true
url: "https://github.com/Agentboxx-dev/Agentboxx"
homepage: "https://pypi.org/project/agentboxx/"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["accountability", "agents", "ai", "audit", "cryptography", "flight-recorder", "python", "sandbox", "security", "aisafety"]
stars: 9
forks: 2
openIssues: 12
closedIssues: 46
watchers: 0
contributors: 4
recentReleases: 9
createdAt: "2026-10-22T03:11:08Z"
lastCommitAt: "2026-12-27T16:41:52Z"
lastReleaseAt: "2026-12-24T10:21:53Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 63
maintainers: ["Prathmesh010190", "YogirajXD", "johnw1ck-7678"]
openGraphImageUrl: "https://opengraph.githubassets.com/c7d1e5c6a633ae2d2bf3734da0d39335d01af74f9d4f806ce2f048687e7f75d0/Agentboxx-dev/Agentboxx"
discussionCount: 0
---

> **Demo:** `agentbox demo` runs a scripted stuck-agent scenario locally (no Docker, no API key). To re-record the terminal GIF, see [`docs/RECORDING.md`](https://github.com/Agentboxx-dev/Agentboxx/blob/HEAD/docs/RECORDING.md).

> **Note**
>
> **v0.5.0.** Package on [PyPI](https://pypi.org/project/agentboxx/) (`pip install agentboxx`). Tested with sandboxed execution, cryptographic signing, loop detection, and live model execution. Interfaces may evolve before v1.0. Known gaps are listed under [Limitations](#limitations).

---

## Why agentboxx

Most agent tooling records what the agent *says* it did, from inside the agent's own process. agentbox observes from the outside.
