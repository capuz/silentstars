---
repo: "PedValme/foreman"
name: "foreman"
description: "Stops a coding agent from skipping, deleting or weakening tests to get a green check. Hermes Agent plugin and GitHub Action."
readmeQualityOk: true
url: "https://github.com/PedValme/foreman"
homepage: "https://github.com/PedValme/foreman/blob/main/plugin/README.md"
language: "Python"
languages: ["Python"]
languagePcts: [84]
topics: ["ai-agents", "ci", "code-review", "coding-agents", "developer-tools", "git-hooks", "github-actions", "hermes-agent", "test-integrity", "testing"]
stars: 31
forks: 10
openIssues: 1
closedIssues: 10
watchers: 0
contributors: 10
recentReleases: 0
createdAt: "2026-11-09T23:54:12Z"
lastCommitAt: "2026-12-28T12:14:24Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 97
undervaluedScore: 46
maintainers: ["pedrovalme-bot", "lucifer-135", "dantebo3010"]
openGraphImageUrl: "https://opengraph.githubassets.com/968baf602efd792bc8ae1c5d27ee636ea4c82d3b18c6d9bab4b0d79ac5c72075/PedValme/foreman"
---

# Foreman

🏆 **1st place** in the [Nous Research Hermes Agent Plugin Hackathon](https://x.com/NousResearch/status/2123882434173559007)
(nearly 1,000 entries).

**Stop your coding agent from rigging its own green check.** When an agent cannot make a test pass, it can skip
it, delete it, or change what the check runs, and still hand you a green build. Foreman reads the actual diff
before the agent commits, pushes, opens a pull request or merges, and refuses the change. It runs inside Hermes
Agent, and as a check on GitHub pull requests for any other agent; adapters for Claude Code, Codex, pi and OpenCode
are under construction. No model makes that call: the detector is plain code and git. A prompt asks the agent to behave; Foreman reads what it did.
