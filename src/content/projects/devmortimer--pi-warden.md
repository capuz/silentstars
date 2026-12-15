---
repo: "DevMortimer/pi-warden"
name: "pi-warden"
description: "Zero-key runtime guardrails for Pi, Claude Code, and Codex — blocks destructive commands and secret exfiltration, enforces project rules, and breaks agent loops."
readmeQualityOk: true
url: "https://github.com/DevMortimer/pi-warden"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [83]
topics: ["guardrails", "pi-extension", "pi-package", "typesafe", "agent-guardrails", "claude-code", "codex", "coding-agents", "prompt-injection"]
stars: 207
forks: 34
openIssues: 1
closedIssues: 48
watchers: 2
contributors: 20
recentReleases: 10
createdAt: "2026-09-16T03:58:46Z"
lastCommitAt: "2026-12-15T10:02:47Z"
lastReleaseAt: "2026-09-24T08:03:10Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 33
maintainers: ["DevMortimer", "jennymaeleidig", "htrung14"]
openGraphImageUrl: "https://opengraph.githubassets.com/c5c200f65d7d270ea2efb77b5707ea57158d840d8efd70460e94ff49393347ee/DevMortimer/pi-warden"
fundingLinks: ["GITHUB:https://github.com/DevMortimer"]
discussionCount: 0
---

# pi-warden

**Zero API keys required. $0 out of the box.** pi-warden stands between a coding agent and your machine. Install it with one command and ~90% of its protection runs locally in deterministic code — stopping destructive commands, blocking secret exfiltration after untrusted web reads, catching mechanical project-rule violations in `<1 ms`, reclaiming stale screenshots and logs without breaking prompt caches, and catching edit-revert and thrash loops before they burn your session.

Want semantic judgment on top? Run `/warden enable` to add [Jev](https://typesafe.ai) as optional semantic toppings (`~1` request per coding turn thanks to 95%-frugal gating): it judges subtle prose rules, unverified "done" claims, non-pattern irreversible actions, and smoothly declassifies routine developer pushes when the taint firewall would otherwise fail closed offline.

It runs inside [Pi](https://github.com/earendil-works/pi), and as hooks in Claude Code and Codex.
OpenCode can also show project-rule feedback after file writes and edits.
