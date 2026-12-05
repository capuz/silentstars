---
repo: "tusharsrivastava/shark-skills"
name: "shark-skills"
description: "A Claude Code plugin that runs a session like an engineering team: an operator routes each task to a direct fix or to agents (code writer, debugger with real breakpoints, lead engineer), hooks guard secret files, and each release ships with an eval attestation."
readmeQualityOk: true
url: "https://github.com/tusharsrivastava/shark-skills"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [72, 23]
topics: ["agent-orchestration", "agents-md", "ai-agents", "anthropic", "claude", "claude-code", "claude-code-plugin", "claude-code-skills", "debugging", "developer-tools"]
stars: 47
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-16T19:32:40Z"
lastCommitAt: "2026-12-05T12:22:25Z"
lastReleaseAt: "2026-11-24T10:26:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 38
maintainers: ["tusharsrivastava"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1460474091/05fb47ac-8957-4524-98b1-9e5599a2e441"
discussionCount: 1
---

---

exists because breaking it cost me hours. Steal them. Change them. Make them stricter for your project.</p>

One Claude Code session is sufficient for a small fix. For a feature that changes many modules, more agents do
not solve the problem. Parallel agents overwrite each other's files. An agent makes a failing test pass because it
deletes the test. An agent reports a bug as fixed, but the bug is still there. Parallel agents with no shared plan
just make code messier, faster.

Most agent kits control the agent with prompts. **shark** (18 skills, 8 agents, 6 hooks) adds scripts and hooks that
check the result. A statement in the chat does not pass these checks. shark is also for the work after the
first release: debugging, review and maintenance of production code. What shark adds:
